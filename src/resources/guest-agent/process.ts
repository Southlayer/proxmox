import {
  ProxmoxError,
  ProxmoxResponseError,
  throwValidationError,
} from "../../errors.js";
import {
  responseObject,
  optionalText,
  optionalNumber,
  optionalBoolean,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { vmPath, operationParameters } from "../qemu/requests.js";
import type { VmScope } from "../qemu/requests.js";
import { pollGuest } from "./polling.js";
import type { GuestWaitOptions } from "./polling.js";

/** Captured output cap, subordinate to the transport's independent response cap. */
const MAX_OUTPUT_BYTES = 256 * 1024;
/** One direct exec-status response; absent fields are never synthesized. */
export interface GuestProcessStatus {
  /** Whether the agent reports that execution ended. */
  exited: boolean;
  /** Native exit code when normally terminated. */
  exitCode?: number | undefined;
  /** Native signal or Windows exception code, when provided. */
  signal?: number | undefined;
  /** Plain text already decoded by Proxmox; never Base64-decoded again. */
  stdout?: string | undefined;
  /** Plain text already decoded by Proxmox. */
  stderr?: string | undefined;
  /** Native output capture truncation, if reported. */
  stdoutTruncated?: boolean | undefined;
  /** Native error capture truncation, if reported. */
  stderrTruncated?: boolean | undefined;
  /** Sensitive native response, never logged by the SDK. */
  raw: Readonly<Record<string, unknown>>;
}
/** Process monitoring with optional explicit nonzero-exit rejection. */
export interface GuestProcessWaitOptions extends GuestWaitOptions {
  /** Default false returns native failure evidence instead of throwing. */
  throwOnNonZero?: boolean;
}
/** Safe guest execution failure; deliberately excludes arguments and output. */
export class ProxmoxGuestProcessError extends ProxmoxError {
  /** Retains numeric exit evidence only, without guest output or command text. */
  constructor(
    /** Native exit code, if reported. */
    public readonly exitCode: number | undefined,
    /** Native termination signal, if reported. */
    public readonly terminationSignal: number | undefined,
  ) {
    super("guest-process-failed", "Guest process did not exit successfully.");
  }
}
/** Validates native process identifiers without coercing JavaScript strings. */
export function validateGuestPid(pid: number): void {
  if (!Number.isSafeInteger(pid) || pid < 1) {
    throwValidationError("parameters", "range");
  }
}
/** Validates direct exec-status fields, including PVE's numeric booleans. */
function processStatus(value: unknown): GuestProcessStatus {
  const data = responseObject(value);
  const exited = optionalBoolean(data, "exited");
  const stdout = optionalText(data, "out-data");
  const stderr = optionalText(data, "err-data");
  const exitCode = optionalNumber(data, "exitcode");
  const signal = optionalNumber(data, "signal");
  if (
    exited === undefined ||
    (stdout !== undefined && Buffer.byteLength(stdout) > MAX_OUTPUT_BYTES) ||
    (stderr !== undefined && Buffer.byteLength(stderr) > MAX_OUTPUT_BYTES) ||
    (exitCode !== undefined && !Number.isSafeInteger(exitCode)) ||
    (signal !== undefined && !Number.isSafeInteger(signal))
  ) {
    throw new ProxmoxResponseError();
  }
  return {
    exited,
    exitCode,
    signal,
    stdout,
    stderr,
    stdoutTruncated: optionalBoolean(data, "out-truncated"),
    stderrTruncated: optionalBoolean(data, "err-truncated"),
    raw: { ...data },
  };
}
/** Guest PID handle, unrelated to UPID tasks; PID reuse/restarts can invalidate it. */
export class GuestProcess {
  /** Creates a lazy handle; does not query or launch a guest process. */
  constructor(
    private readonly scope: VmScope,
    /** Guest process identifier; not a UPID. */
    public readonly pid: number,
  ) {
    validateGuestPid(pid);
  }
  /** Reads direct native status; output is bounded and already decoded by PVE. */
  async status(options: ReadOptions = {}): Promise<GuestProcessStatus> {
    operationParameters(options, {});
    return processStatus(
      await this.scope.raw.get(vmPath(this.scope, "agent", "exec-status"), {
        ...options,
        parameters: { pid: this.pid },
      }),
    );
  }
  /** Explicit sequential monitoring; abort/deadline/iterator exit never terminate the process. */
  watch(options: GuestWaitOptions = {}): AsyncGenerator<GuestProcessStatus> {
    return pollGuest(
      (signal) => this.status({ signal }),
      (status) => status.exited,
      options,
      this.scope.tasks().closeSignal,
    );
  }
  /**
   * Waits locally for exit; default returns nonzero exit codes for caller policy.
   * @param options - Deadline, cancellation and optional failure rejection.
   * @returns Final native exit evidence; missing exit status is not success.
   * @throws {ProxmoxGuestProcessError} If explicitly requested and exit is nonzero/unknown.
   */
  async wait(
    options: GuestProcessWaitOptions = {},
  ): Promise<GuestProcessStatus> {
    operationParameters(options, {
      intervalMs: "integer",
      timeoutMs: "integer",
      throwOnNonZero: "boolean",
    });
    const { throwOnNonZero, ...monitoring } = options;
    for await (const status of this.watch(monitoring)) {
      if (status.exited) {
        if (
          throwOnNonZero &&
          (status.exitCode !== 0 || status.signal !== undefined)
        ) {
          throw new ProxmoxGuestProcessError(status.exitCode, status.signal);
        }
        return status;
      }
    }
    throw new ProxmoxResponseError();
  }
}
