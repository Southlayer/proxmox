import { serializeRetention } from "../backups/retention.js";
import { operationParameters } from "../qemu/requests.js";
import type { OptionRule } from "../qemu/requests.js";
import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import { validateNodeName } from "../../shared/data.js";
import type {
  StorageConfiguration,
  StorageUpdate,
  StorageWriteOptions,
} from "./types.js";

/** Verifies a native storage ID without permitting path or list injection. */
export function storageIdentifier(value: unknown): string {
  if (
    typeof value !== "string" ||
    !/^[a-zA-Z][a-zA-Z0-9_.-]*[a-zA-Z0-9]$/.test(value) ||
    value.length > 255
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
/** Backend-specific schema subset from pinned pve-storage Plugin::options methods. */
const backendFields: Readonly<
  Record<string, Readonly<Record<string, OptionRule>>>
> = {
  dir: { path: "string", shared: "boolean" },
  nfs: {
    path: "string",
    server: "string",
    export: "string",
    options: "string",
  },
  cifs: {
    path: "string",
    server: "string",
    share: "string",
    username: "string",
    password: "string",
    domain: "string",
    smbversion: "string",
  },
  cephfs: {
    path: "string",
    monhost: "string",
    "fs-name": "string",
    username: "string",
    keyring: "string",
    fuse: "boolean",
  },
  lvm: { vgname: "string", base: "string", shared: "boolean" },
  lvmthin: { vgname: "string", thinpool: "string" },
  zfspool: { pool: "string", sparse: "boolean", blocksize: "string" },
  rbd: {
    pool: "string",
    monhost: "string",
    username: "string",
    keyring: "string",
    krbd: "boolean",
    namespace: "string",
    "data-pool": "string",
  },
  iscsi: { portal: "string", target: "string" },
  pbs: {
    server: "string",
    datastore: "string",
    namespace: "string",
    username: "string",
    password: "string",
    fingerprint: "string",
    "encryption-key": "string",
    "master-pubkey": "string",
    port: "integer",
  },
};
/** Native fields fixed after creation; native generated mount paths need not be supplied. */
const fixedFields: Readonly<Record<string, readonly string[]>> = {
  dir: ["path"],
  nfs: ["path", "server", "export"],
  cifs: ["path", "server", "share"],
  cephfs: ["path"],
  lvm: ["vgname", "base"],
  lvmthin: ["vgname", "thinpool"],
  zfspool: ["pool"],
  iscsi: ["portal", "target"],
  pbs: ["server", "datastore"],
  rbd: [],
};
/** Required creation fields, excluding native defaults and generated mount paths. */
const requiredFields: Readonly<Record<string, readonly string[]>> = {
  dir: ["path"],
  nfs: ["server", "export"],
  cifs: ["server", "share"],
  lvm: ["vgname"],
  lvmthin: ["vgname", "thinpool"],
  zfspool: ["pool"],
  iscsi: ["portal", "target"],
  pbs: ["server", "datastore"],
  rbd: [],
  cephfs: [],
};
/** Validates and snapshots a bounded native list without permitting compound-property injection. */
export function storageList(value: unknown, kind: "content" | "nodes"): string {
  if (!Array.isArray(value) || value.length === 0 || value.length > 1024) {
    throwValidationError("parameters", "format");
  }
  for (const item of value) {
    if (kind === "nodes") {
      validateNodeName(item);
    } else if (
      ![
        "images",
        "rootdir",
        "iso",
        "vztmpl",
        "backup",
        "snippets",
        "import",
      ].includes(item)
    ) {
      throwValidationError("parameters", "format");
    }
  }
  return value.join(",");
}
/** Serializes only verified backend fields, preserving false and rejecting irrelevant options. */
export function storageParameters(
  config: StorageConfiguration | StorageUpdate,
  create: boolean,
): Record<string, string | number | boolean> {
  requireRecord(config, "parameters");
  if (
    typeof config.type !== "string" ||
    !Object.hasOwn(backendFields, config.type)
  ) {
    throwValidationError("parameters", "format");
  }
  const { content, nodes, retention, maxProtectedBackups, ...scalar } = config;
  const fields = backendFields[config.type];
  const parameters = operationParameters(
    scalar,
    { ...fields, id: "string", type: "string", disable: "boolean" },
    false,
  );
  if (create) {
    parameters.storage = storageIdentifier(parameters.id);
    for (const field of requiredFields[config.type] ?? []) {
      if (typeof parameters[field] !== "string" || !parameters[field]) {
        throwValidationError("parameters", "required");
      }
    }
  } else {
    if (
      parameters.id !== undefined ||
      (fixedFields[config.type] ?? []).some(
        (field) => parameters[field] !== undefined,
      )
    ) {
      throwValidationError("parameters", "format");
    }
    delete parameters.type;
  }
  delete parameters.id;
  if (retention !== undefined || maxProtectedBackups !== undefined) {
    if (!["dir", "nfs", "cifs", "cephfs", "pbs"].includes(config.type)) {
      throwValidationError("parameters", "format");
    }
    if (retention !== undefined) {
      parameters["prune-backups"] = serializeRetention(retention);
    }
    if (maxProtectedBackups !== undefined) {
      if (
        typeof maxProtectedBackups !== "number" ||
        !Number.isSafeInteger(maxProtectedBackups) ||
        maxProtectedBackups < -1
      ) {
        throwValidationError("parameters", "range");
      }
      parameters["max-protected-backups"] = maxProtectedBackups;
    }
  }
  if (content !== undefined) {
    parameters.content = storageList(content, "content");
  }
  if (nodes !== undefined) {
    parameters.nodes = storageList(nodes, "nodes");
  }
  if (
    parameters.path !== undefined &&
    (typeof parameters.path !== "string" ||
      !parameters.path.startsWith("/") ||
      /[\x00-\x1f]/.test(parameters.path))
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    parameters.port !== undefined &&
    (Number(parameters.port) < 1 || Number(parameters.port) > 65535)
  ) {
    throwValidationError("parameters", "range");
  }
  return parameters;
}
/** Serializes digest and explicit removals; rejects invalid JavaScript options before dispatch. */
export function storageWriteParameters(
  options: StorageWriteOptions,
  allowDelete = true,
): Record<string, string | number | boolean> {
  requireRecord(options, "parameters");
  const { delete: removed, ...scalar } = options;
  const parameters = operationParameters(scalar, { digest: "string" });
  if (removed !== undefined) {
    if (
      !allowDelete ||
      !Array.isArray(removed) ||
      removed.length === 0 ||
      removed.length > 64 ||
      removed.some(
        (field) =>
          typeof field !== "string" ||
          !/^[a-z][a-z0-9_-]*$/.test(field) ||
          ["type", "storage", "digest", "delete"].includes(field),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    parameters.delete = removed.join(",");
  }
  return parameters;
}
