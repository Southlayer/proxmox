import { throwValidationError } from "../errors.js";
import type { ValidationField } from "../errors.js";

/**
 * Checks object-shaped JavaScript input, excluding arrays and null.
 * @param value - Untrusted input.
 * @returns Whether properties can be inspected.
 */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
/**
 * Rejects non-object input before accessing properties.
 * @param value - Untrusted input.
 * @param field - Safe diagnostic location.
 * @throws {ProxmoxValidationError} For non-object input.
 */
export function requireRecord(
  value: unknown,
  field: ValidationField,
): asserts value is Record<string, unknown> {
  if (!isRecord(value)) {
    throwValidationError(field, "type");
  }
}
/**
 * Validates an optional native signal before subscribing or combining signals.
 * @param signal - JavaScript input.
 * @throws {ProxmoxValidationError} For non-signal values.
 */
export function validateSignal(
  signal: unknown,
): asserts signal is AbortSignal | undefined {
  if (signal !== undefined && !(signal instanceof AbortSignal)) {
    throwValidationError("signal", "type");
  }
}
