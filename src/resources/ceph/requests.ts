import {
  responseObject,
  optionalText,
  optionalBoolean,
} from "../../shared/data.js";
import type { CephSafety } from "./types.js";
import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { ReadOptions } from "../../shared/data.js";
import type { Parameters } from "../../core/transport.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";

/** Existing client dependencies and requesting node; Ceph data may still be cluster-wide. */
export interface CephScope {
  /** Shared authenticated native API access. */ raw: RawApi;
  /** Existing client-local Proxmox task registry. */ tasks: () => Tasks;
  /** Requesting node, not a Ceph cluster identity. */ node: string;
}
/** Builds decoded Ceph API segments without creating a new origin or transport. */
export function cephPath(scope: CephScope, ...suffix: string[]): string[] {
  return ["nodes", scope.node, "ceph", ...suffix];
}
/** Validates native service IDs using pinned SERVICE_REGEX; no path or property injection. */
export function cephServiceId(value: unknown): string {
  if (
    typeof value !== "string" ||
    value.length > 200 ||
    !/^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(value)
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
/** Enforces explicit numeric OSD identities for JavaScript callers without coercion. */
export function cephOSDId(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    throwValidationError("parameters", "range");
  }
  return value;
}
/** Submits one native task operation through existing authenticated access; no retries or local orchestration. */
export async function cephTask(
  scope: CephScope,
  method: "post" | "put" | "delete",
  suffix: readonly string[],
  parameters: Parameters,
  options: ReadOptions,
): Promise<ProxmoxTask> {
  return taskResponse(
    scope,
    await scope.raw[method](cephPath(scope, ...suffix), {
      parameters,
      ...options,
    }),
  );
}
/** Validates native synchronous mutation acknowledgement without claiming health or background completion. */
export async function cephWrite(
  scope: CephScope,
  method: "post" | "put" | "delete",
  suffix: readonly string[],
  parameters: Parameters,
  options: ReadOptions,
): Promise<void> {
  const value = await scope.raw[method](cephPath(scope, ...suffix), {
    parameters,
    ...options,
  });
  if (value !== null) {
    throw new ProxmoxResponseError(true);
  }
}

/** Reads verified native heuristic safety without assuming a stable reservation or interpreting remote text. */
export async function readCephSafety(
  scope: CephScope,
  service: "osd" | "mon" | "mds",
  id: string | number,
  action: "stop" | "destroy",
  options: ReadOptions,
): Promise<CephSafety> {
  operationParameters(options, {});
  operationParameters(
    { service, action },
    { service: ["osd", "mon", "mds"], action: ["stop", "destroy"] },
    false,
  );
  const identity =
    service === "osd" ? String(cephOSDId(id)) : cephServiceId(id);
  const data = responseObject(
    await scope.raw.get(cephPath(scope, "cmd-safety"), {
      parameters: { service, id: identity, action },
      ...options,
    }),
  );
  const safe = optionalBoolean(data, "safe");
  if (safe === undefined) {
    throw new ProxmoxResponseError();
  }
  return { safe, status: optionalText(data, "status"), raw: { ...data } };
}
