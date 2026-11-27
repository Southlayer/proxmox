import { isRecord } from "../../core/validation.js";
import type { Parameters } from "../../core/transport.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import {
  responseObject,
  responseArray,
  textField,
  optionalText,
  optionalNumber,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type {
  VMConfig,
  VMConfiguration,
  PendingChange,
  ConfigUpdateOptions,
} from "./types.js";
import { operationParameters, vmPath, taskResponse } from "./requests.js";
import type { VmScope } from "./requests.js";
import type { ProxmoxTask } from "../../tasks/task.js";

/** Native typed scalar fields; unknown configuration belongs in the explicit native escape hatch. */
const CONFIG_RULES = {
  name: "string",
  description: "string",
  cores: "integer",
  sockets: "integer",
  cpu: "string",
  memory: "integer",
  balloon: "integer",
  numa: "boolean",
  bios: ["seabios", "ovmf"],
  machine: "string",
  boot: "string",
  agent: "string",
  tags: "string",
  startup: "string",
  onboot: "boolean",
  scsihw: [
    "lsi",
    "lsi53c810",
    "virtio-scsi-pci",
    "virtio-scsi-single",
    "megasas",
    "pvscsi",
  ],
} as const;
/** Validates dynamic disk/interface field bounds from the pinned schema. */
export function validateDeviceKey(key: string, network = false): void {
  const match = /^(scsi|sata|ide|virtio|net)(\d+)$/.exec(key);
  const limits: Record<string, number> = {
    scsi: 31,
    sata: 6,
    ide: 4,
    virtio: 16,
    net: 32,
  };
  if (
    !match ||
    !match[1] ||
    !match[2] ||
    network !== (match[1] === "net") ||
    Number(match[2]) >= (limits[match[1]] ?? 0) ||
    String(Number(match[2])) !== match[2]
  ) {
    throwValidationError("parameters", "format");
  }
}
/**
 * Validates and snapshots native config without mutating the input.
 * @throws {ProxmoxValidationError} For invalid JavaScript values, ranges or native collisions.
 */
export function serializeConfig(
  config: VMConfig,
): Record<string, string | number | boolean> {
  if (!isRecord(config)) {
    throwValidationError("parameters", "type");
  }
  const { native, ...typed } = config;
  const rules: Record<
    string,
    "string" | "integer" | "boolean" | readonly string[]
  > = { ...CONFIG_RULES };
  for (const key of Object.keys(typed)) {
    if (/^(scsi|sata|ide|virtio|net)\d+$/.test(key)) {
      validateDeviceKey(key, key.startsWith("net"));
      rules[key] = "string";
    }
  }
  const result = operationParameters(typed, rules);
  validateConfigRanges(result);
  if (native !== undefined) {
    mergeNative(result, native);
  }
  return result;
}
/** Checks cross-field constraints and native minimums without inventing host capabilities. */
function validateConfigRanges(config: Parameters): void {
  for (const key of ["cores", "sockets"]) {
    if (typeof config[key] === "number" && config[key] < 1) {
      throwValidationError("parameters", "range");
    }
  }
  if (typeof config.memory === "number" && config.memory < 16) {
    throwValidationError("parameters", "range");
  }
  if (
    typeof config.balloon === "number" &&
    typeof config.memory === "number" &&
    config.balloon > config.memory
  ) {
    throwValidationError("parameters", "range");
  }
}
/** Merges explicitly unwrapped native fields, prohibiting control fields and duplicate ownership. */
function mergeNative(
  result: Record<string, string | number | boolean>,
  native: unknown,
): void {
  if (!isRecord(native)) {
    throwValidationError("parameters", "type");
  }
  for (const [key, value] of Object.entries(native)) {
    if (
      !/^[a-z][a-z0-9_-]*$/i.test(key) ||
      [
        "node",
        "vmid",
        "delete",
        "revert",
        "force",
        "digest",
        "background_delay",
        "archive",
        "start",
        "pool",
        "storage",
      ].includes(key) ||
      Object.hasOwn(result, key) ||
      Object.hasOwn(CONFIG_RULES, key) ||
      /^(scsi|sata|ide|virtio|net)\d+$/.test(key)
    ) {
      throwValidationError("parameters", "format");
    }
    if (
      (typeof value !== "string" &&
        typeof value !== "boolean" &&
        typeof value !== "number") ||
      (typeof value === "number" && !Number.isFinite(value))
    ) {
      throwValidationError("parameters", "type");
    }
    result[key] = value;
  }
}
/** Parses selected native config fields while retaining the complete response separately. */
export function parseConfiguration(value: unknown): VMConfiguration {
  const data = responseObject(value);
  return {
    digest: optionalText(data, "digest"),
    name: optionalText(data, "name"),
    memory: optionalNumber(data, "memory"),
    raw: { ...data },
  };
}
/** Validates a pending entry; values intentionally remain unknown to accommodate native property types. */
function parsePending(value: unknown): PendingChange {
  const data = responseObject(value);
  const deletion = optionalNumber(data, "delete");
  if (deletion !== undefined && ![0, 1, 2].includes(deletion)) {
    throw new ProxmoxResponseError();
  }
  return {
    key: textField(data, "key"),
    value: data.value,
    pending: data.pending,
    delete: deletion,
  };
}
/** Creates a validated native comma-separated field list, never concatenating arbitrary user text. */
export function fieldList(fields: readonly string[]): string {
  if (
    !Array.isArray(fields) ||
    fields.length === 0 ||
    fields.some(
      (field) =>
        typeof field !== "string" || !/^[a-z][a-z0-9_-]*$/i.test(field),
    )
  ) {
    throwValidationError("parameters", "format");
  }
  return [...new Set(fields)].join(",");
}
/** Active/pending configuration access. Writes never restart a VM implicitly. */
export class VMConfigurationResource {
  /** Creates an inert config scope sharing the client's transport and task registry. */
  constructor(private readonly scope: VmScope) {}
  /** Reads active values explicitly using current=1; pending values are excluded. */
  async get(options: ReadOptions = {}): Promise<VMConfiguration> {
    return parseConfiguration(
      await this.scope.raw.get(vmPath(this.scope, "config"), {
        ...options,
        parameters: { current: true },
      }),
    );
  }
  /** Reads the effective desired config (native default includes pending values). */
  async desired(options: ReadOptions = {}): Promise<VMConfiguration> {
    return parseConfiguration(
      await this.scope.raw.get(vmPath(this.scope, "config"), options),
    );
  }
  /** Reads both active and pending fields, preserving pending deletion flags and absent values. */
  async pending(options: ReadOptions = {}): Promise<PendingChange[]> {
    return responseArray(
      await this.scope.raw.get(vmPath(this.scope, "pending"), options),
      parsePending,
    );
  }
  /**
   * Applies configuration once via the native asynchronous API. May hotplug/allocate storage.
   * @returns null for synchronous completion, otherwise a shared task handle; no reboot is performed.
   * @throws {ProxmoxError} For validation, permission, digest conflict or unknown submitted outcome.
   */
  update(
    config: VMConfig,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    return this.write(serializeConfig(config), options);
  }
  /** Reverts only named pending fields; does not restore an arbitrary prior active configuration. */
  revert(
    fields: readonly string[],
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    return this.write({ revert: fieldList(fields) }, options);
  }
  /**
   * Removes named configuration fields; disk removal should use the explicit disk API.
   * Disk fields are rejected here because removing unused disks can destroy volumes.
   */
  remove(
    fields: readonly string[],
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    const list = fieldList(fields);
    if (
      fields.some((field) =>
        /^(scsi|sata|ide|virtio|unused|efidisk|tpmstate)\d+$/.test(field),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    return this.write({ delete: list }, options);
  }
  /** Dispatches a validated config write and preserves null/UPID response semantics. */
  async write(
    parameters: Parameters,
    options: ConfigUpdateOptions,
  ): Promise<ProxmoxTask | null> {
    const controls = operationParameters(options, { digest: "string" });
    if (
      typeof controls.digest === "string" &&
      !/^[a-f0-9]{40}$/i.test(controls.digest)
    ) {
      throwValidationError("parameters", "format");
    }
    const response = await this.scope.raw.post(vmPath(this.scope, "config"), {
      ...options,
      parameters: { ...parameters, ...controls },
    });
    if (response === null) {
      return null;
    }
    return taskResponse(this.scope, response);
  }
}
