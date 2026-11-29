import { ProxmoxResponseError, throwValidationError } from "../errors.js";
import { isRecord } from "../core/validation.js";

/** Read-only I/O options for typed resources. */
export interface ReadOptions {
  /** Cancels local I/O without cancelling remote operations. */
  signal?: AbortSignal;
}
/**
 * Validates an external object without trusting a type assertion.
 * @param value - Unwrapped upstream data.
 * @returns Object whose individual fields still require validation.
 */
export function responseObject(value: unknown): Record<string, unknown> {
  if (!isRecord(value)) {
    throw new ProxmoxResponseError();
  }
  return value;
}
/** Reads a string field, rejecting malformed upstream data without echoing it. */
export function textField(
  value: Record<string, unknown>,
  field: string,
): string {
  const text = value[field];
  if (typeof text !== "string") {
    throw new ProxmoxResponseError();
  }
  return text;
}
/** Reads a finite numeric field without silently coercing strings. */
export function numberField(
  value: Record<string, unknown>,
  field: string,
): number {
  const number = value[field];
  if (typeof number !== "number" || !Number.isFinite(number)) {
    throw new ProxmoxResponseError();
  }
  return number;
}
/** Reads an optional native string; absence remains undefined. */
export function optionalText(
  value: Record<string, unknown>,
  field: string,
): string | undefined {
  if (value[field] === undefined) {
    return undefined;
  }
  return textField(value, field);
}
/** Reads an optional finite number; absence remains undefined. */
export function optionalNumber(
  value: Record<string, unknown>,
  field: string,
): number | undefined {
  if (value[field] === undefined) {
    return undefined;
  }
  return numberField(value, field);
}
/** Normalizes documented PVE booleans (boolean or numeric 0/1) without truthy coercion. */
export function optionalBoolean(
  value: Record<string, unknown>,
  field: string,
): boolean | undefined {
  const flag = value[field];
  if (flag === undefined || typeof flag === "boolean") {
    return flag;
  }
  if (flag === 0 || flag === 1) {
    return flag === 1;
  }
  throw new ProxmoxResponseError();
}
/** Validates an upstream array before applying a documented item parser. */
export function responseArray<T>(
  value: unknown,
  parse: (item: unknown) => T,
): T[] {
  if (!Array.isArray(value)) {
    throw new ProxmoxResponseError();
  }
  // Parsers receive only the documented item, never Array.map indices or its array.
  return value.map((item) => parse(item));
}
/** Validates documented PVE VMID bounds; allocation remains non-atomic. */
export function validateVmid(vmid: number): void {
  if (!Number.isSafeInteger(vmid) || vmid < 100 || vmid > 999_999_999) {
    throwValidationError("parameters", "range");
  }
}
/** Validates a single node name before creating a synchronous resource handle. */
export function validateNodeName(node: string): void {
  if (
    typeof node !== "string" ||
    !/^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(node)
  ) {
    throwValidationError("path", "format");
  }
}
