import type { RawApi } from "../../core/client.js";
import { waitForOperation } from "../../core/cancellation.js";
import {
  ProxmoxError,
  ProxmoxCapacityError,
  ProxmoxClosedError,
  ProxmoxCancellationError,
} from "../../errors.js";
import { vmPath } from "../qemu/requests.js";
import type { VmScope } from "../qemu/requests.js";
import type { ReadOptions } from "../../shared/data.js";
import { processStatus } from "./process-contract.js";
import type { GuestProcessStatus } from "./process-contract.js";

/** Maximum retained PID generations per client, including in-flight spawn reservations. */
const MAX_PROCESS_RECORDS = 32;
/** Weak client ownership; each registry has bounded records and clears on client close. */
const REGISTRIES = new WeakMap<RawApi, ProcessRegistry>();
/** Explicit local invalidation, not evidence that a remote process failed or stopped. */
export class ProxmoxGuestProcessStaleError extends ProxmoxError {
  /** Creates a sanitized identity/lifetime error with no command or output. */
  constructor() {
    super(
      "guest-process-stale",
      "Guest process handle was released or superseded; remote state is unknown.",
    );
  }
}
/** One client-local PID generation shared by all local handles. */
export interface ProcessRecord {
  /** Collision-free node/VM/PID key. */
  key: string;
  /** Native VM identity and authenticated access. */
  scope: VmScope;
  /** Native guest process identifier. */
  pid: number;
  /** False after explicit release, a new spawn with reused PID, or client shutdown. */
  valid: boolean;
  /** Cancels local readers on explicit invalidation, never remote execution. */
  stop: AbortController;
  /** Single native read in flight; caller abort cannot cancel other subscribers. */
  reading?: Promise<GuestProcessStatus> | undefined;
  /** Terminal evidence retained until explicit release/close, never evicted silently. */
  terminal?: GuestProcessStatus | undefined;
}
/** Bounded coordination for native reaping status reads; distinct from UPID task polling. */
export class ProcessRegistry {
  private readonly records = new Map<string, ProcessRecord>();
  private reservations = 0;
  /** Registers client-close cleanup without timers or network activity. */
  constructor(private readonly closeSignal: AbortSignal) {
    closeSignal.addEventListener("abort", () => this.close(), { once: true });
  }
  /** Rejects overload before command submission; caller must finish its reservation in finally. */
  reserve(): () => void {
    this.checkCapacity();
    this.reservations++;
    let finished = false;
    /** Releases only this submission's reserved slot. */
    return () => {
      if (!finished) {
        this.reservations--;
        finished = true;
      }
    };
  }
  /** Resolves an existing generation or creates an inert record within the fixed capacity. */
  record(scope: VmScope, pid: number): ProcessRecord {
    if (this.closeSignal.aborted) {
      throw new ProxmoxClosedError();
    }
    const key = JSON.stringify([scope.node, scope.vmid, pid]);
    const existing = this.records.get(key);
    if (existing !== undefined) {
      return existing;
    }
    this.checkCapacity();
    const record: ProcessRecord = {
      key,
      scope,
      pid,
      valid: true,
      stop: new AbortController(),
    };
    this.records.set(key, record);
    return record;
  }
  /** Invalidates a previous generation when an explicitly submitted spawn returns a reused PID. */
  spawned(scope: VmScope, pid: number): void {
    const previous = this.records.get(
      JSON.stringify([scope.node, scope.vmid, pid]),
    );
    if (previous !== undefined) {
      this.release(previous);
    }
  }
  /** Joins the only native read or returns retained terminal evidence; no independent reaping reader exists. */
  async status(
    record: ProcessRecord,
    options: ReadOptions,
  ): Promise<GuestProcessStatus> {
    this.checkRecord(record, options.signal);
    if (record.terminal !== undefined) {
      return structuredClone(record.terminal);
    }
    record.reading ??= this.read(record);
    const signal =
      options.signal === undefined
        ? record.stop.signal
        : AbortSignal.any([options.signal, record.stop.signal]);
    try {
      const value = await waitForOperation(
        record.reading,
        signal,
        this.closeSignal,
      );
      this.checkRecord(record, options.signal);
      return structuredClone(value);
    } catch (error) {
      this.checkRecord(record, options.signal);
      throw error;
    }
  }
  /** Explicitly invalidates every local handle for this generation and releases retained output. */
  release(record: ProcessRecord): void {
    record.valid = false;
    record.terminal = undefined;
    record.stop.abort();
    if (this.records.get(record.key) === record) {
      this.records.delete(record.key);
    }
  }
  /** Performs one native read using client/generation cancellation, not subscriber cancellation. */
  private async read(record: ProcessRecord): Promise<GuestProcessStatus> {
    try {
      const result = processStatus(
        await record.scope.raw.get(
          vmPath(record.scope, "agent", "exec-status"),
          { signal: record.stop.signal, parameters: { pid: record.pid } },
        ),
      );
      this.checkRecord(record);
      if (result.exited) {
        record.terminal = result;
      }
      return result;
    } finally {
      record.reading = undefined;
    }
  }
  /** Validates local lifetime and caller cancellation before any new native dispatch. */
  private checkRecord(record: ProcessRecord, signal?: AbortSignal): void {
    if (this.closeSignal.aborted) {
      throw new ProxmoxClosedError();
    }
    if (!record.valid) {
      throw new ProxmoxGuestProcessStaleError();
    }
    if (signal?.aborted) {
      throw new ProxmoxCancellationError();
    }
  }
  /** Refuses unbounded retention instead of silently evicting reaped terminal evidence. */
  private checkCapacity(): void {
    if (this.closeSignal.aborted) {
      throw new ProxmoxClosedError();
    }
    if (this.records.size + this.reservations >= MAX_PROCESS_RECORDS) {
      throw new ProxmoxCapacityError();
    }
  }
  /** Drops all retained output and aborts local readers when the owning client closes. */
  private close(): void {
    for (const record of this.records.values()) {
      this.release(record);
    }
  }
}
/** Resolves the registry owned by this authenticated RawApi, without starting monitoring. */
export function processRegistry(scope: VmScope): ProcessRegistry {
  let registry = REGISTRIES.get(scope.raw);
  if (registry === undefined) {
    registry = new ProcessRegistry(scope.tasks().closeSignal);
    REGISTRIES.set(scope.raw, registry);
  }
  return registry;
}
