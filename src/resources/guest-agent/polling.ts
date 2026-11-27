import { setTimeout as delay } from "node:timers/promises";
import {
  ProxmoxCancellationError,
  ProxmoxClosedError,
  ProxmoxTimeoutError,
} from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import { validatePositiveInteger } from "../../core/request.js";
import type { ReadOptions } from "../../shared/data.js";

/** Local sequential monitoring controls; never terminate remote guest work. */
export interface GuestWaitOptions extends ReadOptions {
  /** Poll interval in milliseconds, default 2000. */
  intervalMs?: number;
  /** Overall local deadline in milliseconds, default 120000. */
  timeoutMs?: number;
}
/** Validates local monitoring controls before callers submit remote execution or install timers. */
export function validateGuestWaitOptions(options: GuestWaitOptions): void {
  operationParameters(options, { intervalMs: "integer", timeoutMs: "integer" });
  validatePositiveInteger(options.intervalMs ?? 2000, "timeoutMs");
  validatePositiveInteger(options.timeoutMs ?? 120_000, "timeoutMs");
}
/**
 * Yields sequential observations with one owned deadline and no idle timer.
 * @param read - One bounded observation using the composed cancellation signal.
 * @param complete - Determines when monitoring can release its resources.
 * @param options - Caller cancellation, interval and overall deadline.
 * @param closeSignal - Existing client shutdown signal.
 * @returns Observations until completion; iterator exit releases its timer.
 * @throws {ProxmoxError} Local cancellation/deadline, shutdown or observation failure.
 */
export async function* pollGuest<T>(
  read: (signal: AbortSignal) => Promise<T>,
  complete: (value: T) => boolean,
  options: GuestWaitOptions,
  closeSignal: AbortSignal,
): AsyncGenerator<T> {
  validateGuestWaitOptions(options);
  const interval = validatePositiveInteger(
    options.intervalMs ?? 2000,
    "timeoutMs",
  );
  const timeout = validatePositiveInteger(
    options.timeoutMs ?? 120_000,
    "timeoutMs",
  );
  const deadline = new AbortController();
  const signals = [deadline.signal, closeSignal];
  if (options.signal !== undefined) {
    signals.push(options.signal);
  }
  const signal = AbortSignal.any(signals);
  const timer = setTimeout(() => deadline.abort(), timeout);
  try {
    while (true) {
      signal.throwIfAborted();
      const value = await read(signal);
      yield value;
      if (complete(value)) {
        return;
      }
      await delay(interval, undefined, { signal });
    }
  } catch (error) {
    if (closeSignal.aborted) {
      throw new ProxmoxClosedError();
    }
    if (options.signal?.aborted) {
      throw new ProxmoxCancellationError();
    }
    if (deadline.signal.aborted) {
      throw new ProxmoxTimeoutError();
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}
