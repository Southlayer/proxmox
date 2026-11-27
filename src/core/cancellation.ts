import { ProxmoxCancellationError, ProxmoxClosedError } from "../errors.js";

/**
 * Stops one caller waiting without aborting the underlying shared operation.
 * @param operation - Shared login or caller-owned transport promise.
 * @param callerSignal - Cancels only this waiter.
 * @param closeSignal - Client shutdown takes precedence over caller cancellation.
 * @param outcomeUnknown - True only after dispatching a write; shared login waiters use false.
 * @returns The operation result if it finishes before local cancellation.
 * @throws {ProxmoxCancellationError} On caller cancellation, without retaining its reason.
 * @throws {ProxmoxClosedError} On shutdown.
 */
export function waitForOperation<T>(
  operation: Promise<T>,
  callerSignal: AbortSignal | undefined,
  closeSignal: AbortSignal,
  outcomeUnknown = false,
): Promise<T> {
  const signals = [closeSignal];
  if (callerSignal) {
    signals.push(callerSignal);
  }
  const signal = AbortSignal.any(signals);
  // Both operation handlers stay attached, so a late shared rejection is consumed.
  return new Promise<T>((resolve, reject) => {
    /** Rejects only this waiter, never the operation needed by other callers. */
    const onAbort = (): void => {
      if (closeSignal.aborted) {
        reject(new ProxmoxClosedError(outcomeUnknown));
      } else {
        reject(new ProxmoxCancellationError(outcomeUnknown));
      }
    };
    signal.addEventListener("abort", onAbort, { once: true });
    if (signal.aborted) {
      onAbort();
    }
    // Remove the listener on every operation completion path.
    operation.then(
      (value) => {
        signal.removeEventListener("abort", onAbort);
        resolve(value);
      },
      (error: unknown) => {
        signal.removeEventListener("abort", onAbort);
        reject(error);
      },
    );
  });
}
