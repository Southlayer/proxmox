import { requireRecord, validateSignal } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import type { FleetOptions } from "./types.js";
/** Validates selectors before creating timers or dispatching reads; returns a defensive snapshot. */
export function fleetOptions(options: FleetOptions): FleetOptions {
  requireRecord(options, "request");
  validateSignal(options.signal);
  for (const key of ["region", "location"] as const) {
    const value = options[key];
    if (value !== undefined && (typeof value !== "string" || !value.length)) {
      throwValidationError("parameters", "format");
    }
  }
  if (
    options.clusters !== undefined &&
    (!Array.isArray(options.clusters) ||
      options.clusters.some((id) => typeof id !== "string" || !id))
  ) {
    throwValidationError("parameters", "format");
  }
  if (options.labels !== undefined) {
    requireRecord(options.labels, "parameters");
    if (
      Object.values(options.labels).some((value) => typeof value !== "string")
    ) {
      throwValidationError("parameters", "type");
    }
  }
  if (options.strict !== undefined && typeof options.strict !== "boolean") {
    throwValidationError("parameters", "type");
  }
  if (
    options.timeoutMs !== undefined &&
    (typeof options.timeoutMs !== "number" ||
      !Number.isSafeInteger(options.timeoutMs) ||
      options.timeoutMs < 1 ||
      options.timeoutMs > 2147483647)
  ) {
    throwValidationError("timeoutMs", "range");
  }
  const { signal, ...settings } = options;
  return { ...structuredClone(settings), ...(signal ? { signal } : {}) };
}
