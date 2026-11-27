import { processRegistry } from "./process-registry.js";
import type { ProcessRecord } from "./process-registry.js";
import type { GuestProcessStatus } from "./process-contract.js";
export type { GuestProcessStatus } from "./process-contract.js";
import {
  ProxmoxError,
  ProxmoxResponseError,
  throwValidationError,
} from "../../errors.js";
import type { ReadOptions } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import type { VmScope } from "../qemu/requests.js";
import { pollGuest } from "./polling.js";
import type { GuestWaitOptions } from "./polling.js";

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
/** Guest PID handle, unrelated to UPID tasks; PID reuse/restarts can invalidate it. */
export class GuestProcess {
  private readonly registry;
  private readonly record: ProcessRecord;
  /** Creates a lazy handle; does not query or launch a guest process.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: VmScope,
    /** Guest process identifier; not a UPID. */
    public readonly pid: number,
  ) {
    validateGuestPid(pid);
    this.registry = processRegistry(scope);
    this.record = this.registry.record(scope, pid);
  }
  /** Releases the shared PID record and invalidates all its local handles; never terminates the guest process. */
  release(): void {
    this.registry.release(this.record);
  }
  /** Reads direct native status; output is bounded and already decoded by PVE. */
  async status(options: ReadOptions = {}): Promise<GuestProcessStatus> {
    operationParameters(options, {});
    return this.registry.status(this.record, options);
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
