import type { Parameters } from "../../core/transport.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { operationParameters, vmPath, taskResponse } from "./requests.js";
import type { VmScope } from "./requests.js";
import type { ConfigUpdateOptions } from "./types.js";
import { responseObject } from "../../shared/data.js";

/** Validates local config controls before any read or write is dispatched. */
export function configControls(options: ConfigUpdateOptions): Parameters {
  const controls = operationParameters(options, { digest: "string" });
  if (
    typeof controls.digest === "string" &&
    !/^[a-f0-9]{40}$/i.test(controls.digest)
  ) {
    throwValidationError("parameters", "format");
  }
  return controls;
}
/**
 * Submits one native asynchronous configuration write without retry/reboot.
 * @returns null for synchronous completion, otherwise the existing shared task handle.
 * @throws {ProxmoxResponseError} With unknown outcome for malformed submitted responses.
 */
export async function writeConfig(
  scope: VmScope,
  parameters: Parameters,
  options: ConfigUpdateOptions,
): Promise<ProxmoxTask | null> {
  const response = await scope.raw.post(vmPath(scope, "config"), {
    ...options,
    parameters: { ...parameters, ...configControls(options) },
  });
  if (response === null) {
    return null;
  }
  return taskResponse(scope, response);
}
/**
 * Protects add/attach/import from overwriting occupied slots, including pending values.
 * Requires the native digest to close the read/write race; never silently falls back to blind writes.
 */
export async function vacantSlotOptions(
  scope: VmScope,
  key: string,
  options: ConfigUpdateOptions,
): Promise<ConfigUpdateOptions> {
  configControls(options);
  const snapshot = { ...options };
  const data = responseObject(
    await scope.raw.get(vmPath(scope, "config"), {
      ...snapshot,
      parameters: {},
    }),
  );
  if (Object.hasOwn(data, key)) {
    throwValidationError("parameters", "format");
  }
  if (typeof data.digest !== "string" || !/^[a-f0-9]{40}$/i.test(data.digest)) {
    throw new ProxmoxResponseError();
  }
  if (snapshot.digest !== undefined && snapshot.digest !== data.digest) {
    throwValidationError("parameters", "format");
  }
  return { ...snapshot, digest: data.digest };
}
