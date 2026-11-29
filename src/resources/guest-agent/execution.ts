import {
  ProxmoxError,
  ProxmoxTimeoutError,
  ProxmoxCancellationError,
  ProxmoxClosedError,
} from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import { validateGuestWaitOptions } from "./polling.js";
import type {
  GuestProcess,
  GuestProcessStatus,
  GuestProcessWaitOptions,
} from "./process.js";
/** Terminal exec result with the acknowledged PID for explicit retention release or later inspection. */
export interface GuestExecutionResult extends GuestProcessStatus {
  /** Acknowledged native guest PID; raw remains the exact exec-status response. */
  pid: number;
}

/** Overall exec deadline exceeded; a known PID distinguishes acknowledged submission from ambiguity. */
export class ProxmoxGuestExecutionTimeoutError extends ProxmoxTimeoutError {
  /** Retains safe PID evidence only, never command arguments/output. */
  constructor(
    /** Known PID after native exec acknowledgement. */ public readonly pid:
      number | undefined,
    outcomeUnknown: boolean,
  ) {
    super(outcomeUnknown);
  }
}
/** Local exec cancellation; never evidence of remote process termination. */
export class ProxmoxGuestExecutionCancellationError extends ProxmoxCancellationError {
  /** Retains safe PID evidence for optional subsequent explicit monitoring. */
  constructor(
    /** Known PID after acknowledgement. */ public readonly pid:
      number | undefined,
    outcomeUnknown: boolean,
  ) {
    super(outcomeUnknown);
  }
}
/** Local shutdown preserves acknowledged guest PID evidence without terminating remote work. */
export class ProxmoxGuestExecutionClosedError extends ProxmoxClosedError {
  /** Saves only the known PID and existing unknown-submission semantics. */
  constructor(
    /** Acknowledged guest PID, if available. */ public readonly pid:
      number | undefined,
    outcomeUnknown: boolean,
  ) {
    super(outcomeUnknown);
  }
}
/**
 * Owns an overall convenience-exec deadline covering submission and process monitoring.
 * @param spawn - Single submission using the composed local cancellation signal.
 * @param options - Validated before submission; timeoutMs defaults to 120000 overall milliseconds.
 * @param closeSignal - Existing client shutdown; never terminates a guest process.
 * @returns Native terminal result; no shell interpolation, retries or guest termination.
 */
export async function executeGuest(
  spawn: (signal: AbortSignal) => Promise<GuestProcess>,
  options: GuestProcessWaitOptions,
  closeSignal: AbortSignal,
): Promise<GuestExecutionResult> {
  operationParameters(options, {
    intervalMs: "integer",
    timeoutMs: "integer",
    throwOnNonZero: "boolean",
  });
  const { throwOnNonZero: _throwOnNonZero, ...monitoring } = options;
  validateGuestWaitOptions(monitoring);
  const deadline = new AbortController();
  const signals = [deadline.signal, closeSignal];
  if (options.signal !== undefined) {
    signals.push(options.signal);
  }
  const signal = AbortSignal.any(signals);
  const timer = setTimeout(
    () => deadline.abort(),
    options.timeoutMs ?? 120_000,
  );
  let pid: number | undefined;
  try {
    const process = await spawn(signal);
    pid = process.pid;
    return { ...(await process.wait({ ...options, signal })), pid };
  } catch (error) {
    const unknownSubmission =
      pid === undefined &&
      error instanceof ProxmoxError &&
      error.outcomeUnknown;
    if (closeSignal.aborted) {
      throw new ProxmoxGuestExecutionClosedError(pid, unknownSubmission);
    }
    if (options.signal?.aborted) {
      throw new ProxmoxGuestExecutionCancellationError(pid, unknownSubmission);
    }
    if (deadline.signal.aborted) {
      throw new ProxmoxGuestExecutionTimeoutError(pid, unknownSubmission);
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}
