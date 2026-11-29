import { requireRecord, validateSignal } from "../../core/validation.js";
import { operationParameters } from "../qemu/requests.js";
import type { ReadOptions } from "../../shared/data.js";
import { ProxmoxError, throwValidationError } from "../../errors.js";
/** Configuration comparison view and explicit managed removals. */
export interface ConfigurationPlanningOptions extends ReadOptions {
  /** Active, effective desired (default), or explicit native pending projection. */ view?:
    "active" | "desired" | "pending";
  /** Explicit configuration properties to remove; disk/rootfs/mount removals stay prohibited. */ remove?: readonly string[];
}
/** Native current/pending evidence independent of QEMU/LXC response wrappers. */
export interface PendingConfigurationValue {
  /** Native configuration key. */ key: string;
  /** Current value, if present. */ value?: unknown;
  /** Explicit desired pending value. */ pending?: unknown;
  /** Native graceful/force pending-delete code 1/2. */ delete?:
    number | undefined;
}
/** Validates read-only planning controls before dispatch, returning only transport read options. */
export function planningOptions(
  options: ConfigurationPlanningOptions,
): ReadOptions {
  requireRecord(options, "parameters");
  validateSignal(options.signal);
  const { remove, ...scalars } = options;
  operationParameters(scalars, { view: ["active", "desired", "pending"] });
  if (
    remove !== undefined &&
    (!Array.isArray(remove) || remove.some((key) => typeof key !== "string"))
  ) {
    throwValidationError("parameters", "format");
  }
  return options.signal ? { signal: options.signal } : {};
}
/** Projects verified pending changes over current values; pending deletes are absence, never zero. */
export function projectPendingConfiguration(
  base: Readonly<Record<string, unknown>>,
  pending: readonly PendingConfigurationValue[],
): Readonly<Record<string, unknown>> {
  const result: Record<string, unknown> = { ...base };
  for (const field of pending) {
    if (field.key === "digest") {
      if (typeof field.value === "string" && field.value !== base.digest) {
        throw new ProxmoxError(
          "api",
          "Configuration changed during planning.",
          409,
        );
      }
      continue;
    }
    if (field.delete === 1 || field.delete === 2) {
      delete result[field.key];
    } else if (field.pending !== undefined) {
      Object.defineProperty(result, field.key, {
        value: structuredClone(field.pending),
        writable: true,
        enumerable: true,
        configurable: true,
      });
    } else if (field.value !== undefined) {
      Object.defineProperty(result, field.key, {
        value: structuredClone(field.value),
        writable: true,
        enumerable: true,
        configurable: true,
      });
    }
  }
  return result;
}
/** Reads an explicit view and guards pending projections against concurrent configuration changes. */
export async function readConfigurationView(
  readActive: (
    options: ReadOptions,
  ) => Promise<Readonly<Record<string, unknown>>>,
  readDesired: (
    options: ReadOptions,
  ) => Promise<Readonly<Record<string, unknown>>>,
  readPending: (
    options: ReadOptions,
  ) => Promise<readonly PendingConfigurationValue[]>,
  options: ConfigurationPlanningOptions,
): Promise<Readonly<Record<string, unknown>>> {
  const read = planningOptions(options);
  if (options.view === "active") {
    return readActive(read);
  }
  if (options.view !== "pending") {
    return readDesired(read);
  }
  const base = await readActive(read);
  const pending = await readPending(read);
  const latest = await readDesired(read);
  if (base.digest !== latest.digest) {
    throw new ProxmoxError(
      "api",
      "Configuration changed during planning.",
      409,
    );
  }
  return projectPendingConfiguration(
    { ...base, digest: latest.digest },
    pending,
  );
}
