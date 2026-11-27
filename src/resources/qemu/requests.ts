import type { RawApi } from "../../core/client.js";
import type { Parameters, Method } from "../../core/transport.js";
import { requireRecord, validateSignal } from "../../core/validation.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";

/** Shared client-local dependencies and immutable VM identity; contains no network state. */
export interface VmScope {
  /** Authenticated native access. */
  raw: RawApi;
  /** Resolves the existing client task registry only when needed. */
  tasks: () => Tasks;
  /** Source node; a successful migration can stale this scope. */
  node: string;
  /** Validated VM identifier. */
  vmid: number;
}
/** Runtime scalar constraints for endpoint-specific option whitelists. */
export type OptionRule =
  "string" | "boolean" | "integer" | "number" | readonly string[];
/** Native scalar options and optional local cancellation. */
export interface NativeOptions {
  /** Local cancellation only; does not undo a submitted write. */
  signal?: AbortSignal;
}
/**
 * Validates endpoint options for JavaScript callers before dispatch.
 * Unknown keys are rejected; raw API access remains available for unwrapped options.
 */
export function operationParameters(
  options: unknown,
  rules: Readonly<Record<string, OptionRule>>,
  allowSignal = true,
): Record<string, string | number | boolean> {
  requireRecord(options, "parameters");
  validateSignal(options.signal);
  const parameters: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(options)) {
    if (key === "signal" && allowSignal) {
      continue;
    }
    const rule = rules[key];
    if (!Object.hasOwn(rules, key) || rule === undefined) {
      throwValidationError("parameters", "format");
    }
    if (value === undefined) {
      continue;
    }
    parameters[key] = validateOptionValue(value, rule);
  }
  return parameters;
}
/** Validates one scalar against its endpoint rule without coercion or sensitive diagnostics. */
function validateOptionValue(
  value: unknown,
  rule: OptionRule,
): string | number | boolean {
  if (rule === "integer") {
    if (
      typeof value !== "number" ||
      !Number.isSafeInteger(value) ||
      value < 0
    ) {
      throwValidationError("parameters", "range");
    }
    return value;
  }
  if (rule === "number") {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
      throwValidationError("parameters", "range");
    }
    return value;
  }
  if (typeof rule === "string") {
    if (typeof value !== rule) {
      throwValidationError("parameters", "type");
    }
  } else if (typeof value !== "string" || !rule.includes(value)) {
    throwValidationError("parameters", "format");
  }
  if (
    typeof value !== "string" &&
    typeof value !== "number" &&
    typeof value !== "boolean"
  ) {
    throwValidationError("parameters", "type");
  }
  return value;
}
/** Constructs decoded path segments without allowing identifiers to change origin. */
export function vmPath(scope: VmScope, ...suffix: string[]): string[] {
  return ["nodes", scope.node, "qemu", String(scope.vmid), ...suffix];
}
/**
 * Validates an operation UPID without exposing malformed response data.
 * @throws {ProxmoxResponseError} With unknown outcome when a submitted write lacks a valid UPID.
 */
export function taskResponse(
  scope: Pick<VmScope, "tasks">,
  value: unknown,
): ProxmoxTask {
  try {
    if (typeof value === "string") {
      return scope.tasks().fromUPID(value);
    }
  } catch {
    throw new ProxmoxResponseError(true);
  }
  throw new ProxmoxResponseError(true);
}
/** Submits a VM operation once and restores its task using the shared registry. */
export async function submitTask(
  scope: VmScope,
  method: Exclude<Method, "GET">,
  suffix: readonly string[],
  parameters: Parameters,
  options: NativeOptions,
): Promise<ProxmoxTask> {
  const path = vmPath(scope, ...suffix);
  const request = { ...options, parameters };
  let value: unknown;
  if (method === "POST") {
    value = await scope.raw.post(path, request);
  } else if (method === "PUT") {
    value = await scope.raw.put(path, request);
  } else {
    value = await scope.raw.delete(path, request);
  }
  return taskResponse(scope, value);
}
