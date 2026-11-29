import { setTimeout as delay } from "node:timers/promises";
import {
  ProxmoxCancellationError,
  ProxmoxClosedError,
  ProxmoxCapacityError,
  throwValidationError,
} from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import type { MetricsWatchOptions, VmMetrics } from "./vm-types.js";

/** Injectable sampling time boundary for deterministic local tests. */
export interface SamplingClock {
  /** Wall-clock Unix milliseconds. */ wall(): number;
  /** Monotonic milliseconds for elapsed durations. */ monotonic(): number;
  /** Cancellable delay; owns and releases its own timer. */ wait(
    milliseconds: number,
    signal: AbortSignal,
  ): Promise<void>;
}
/** Native clocks; no timer starts on import or construction. */
export const samplingClock: SamplingClock = {
  /** Returns wall-clock time. */ wall: () => Date.now(),
  /** Returns monotonic process time. */ monotonic: () => performance.now(),
  /** Releases the native timer on abort. */ async wait(milliseconds, signal) {
    await delay(milliseconds, undefined, { signal });
  },
};
/** Returns a nonnegative counter rate only across increasing counters and positive elapsed time. */
export function counterRate(
  previous: number | undefined,
  current: number | undefined,
  seconds: number,
): number | undefined {
  if (
    previous === undefined ||
    current === undefined ||
    !Number.isSafeInteger(previous) ||
    !Number.isSafeInteger(current) ||
    previous < 0 ||
    current < previous ||
    !Number.isFinite(seconds) ||
    seconds <= 0
  ) {
    return undefined;
  }
  return (current - previous) / seconds;
}
/** One-observation retained iterator; concurrent next calls fail rather than building an unbounded queue. */
export class MetricsSampler implements AsyncIterableIterator<VmMetrics> {
  private readonly stop = new AbortController();
  private readonly signal: AbortSignal;
  private readonly interval: number;
  private ended = false;
  private busy = false;
  private previous:
    | {
        /** Last observation. */ value: VmMetrics;
        /** Monotonic collection time. */ time: number;
      }
    | undefined;
  private cpuIntegral = 0;
  private cpuSeconds = 0;
  /** Retains callbacks and cancellation only; performs no I/O until next(). @internal */
  constructor(
    private readonly read: (signal: AbortSignal) => Promise<VmMetrics>,
    options: MetricsWatchOptions,
    private readonly closed: AbortSignal,
    private readonly clock: SamplingClock = samplingClock,
  ) {
    operationParameters(options, { interval: "integer" });
    const interval = options.interval ?? 2000;
    if (
      !Number.isSafeInteger(interval) ||
      interval < 10 ||
      interval > 2147483647
    ) {
      throwValidationError("parameters", "range");
    }
    this.interval = interval;
    this.signal = AbortSignal.any([
      this.stop.signal,
      closed,
      ...(options.signal ? [options.signal] : []),
    ]);
  }
  /** Returns the same demand-driven iterator. */
  [Symbol.asyncIterator](): AsyncIterableIterator<VmMetrics> {
    return this;
  }
  /** Reads one observation with no overlapping requests and no background work after yield. */
  async next(): Promise<IteratorResult<VmMetrics>> {
    if (this.ended) {
      return { done: true, value: undefined };
    }
    if (this.busy) {
      throw new ProxmoxCapacityError();
    }
    this.busy = true;
    try {
      if (this.previous) {
        await this.clock.wait(this.interval, this.signal);
      }
      this.checkCancellation();
      const value = await this.read(this.signal);
      this.checkCancellation();
      const time = this.clock.monotonic();
      const previous = this.previous;
      if (previous && compatible(previous.value, value)) {
        const seconds = (time - previous.time) / 1000;
        this.derive(previous.value, value, seconds);
      } else {
        this.cpuIntegral = 0;
        this.cpuSeconds = 0;
      }
      this.previous = { value: structuredClone(value), time };
      return { done: false, value };
    } catch (error) {
      this.ended = true;
      this.previous = undefined;
      if (this.stop.signal.aborted) {
        return { done: true, value: undefined };
      }
      this.checkCancellation();
      throw error;
    } finally {
      this.busy = false;
    }
  }
  /** Ends sampling immediately and aborts pending delay/read without cancelling remote work. */
  async return(): Promise<IteratorResult<VmMetrics>> {
    this.ended = true;
    this.previous = undefined;
    this.stop.abort();
    return { done: true, value: undefined };
  }
  /** Ends sampling and propagates the caller's supplied failure. */
  async throw(error: unknown): Promise<IteratorResult<VmMetrics>> {
    await this.return();
    throw error;
  }
  /** Maps native timer aborts to stable SDK errors; shutdown takes precedence. */
  private checkCancellation(): void {
    if (this.closed.aborted) {
      throw new ProxmoxClosedError();
    }
    if (this.signal.aborted) {
      throw new ProxmoxCancellationError();
    }
  }
  /** Calculates aggregate rates and a bounded trapezoidal CPU average without retaining sample history. */
  private derive(
    previous: VmMetrics,
    current: VmMetrics,
    seconds: number,
  ): void {
    current.network.bytesInPerSecond = counterRate(
      previous.network.bytesIn,
      current.network.bytesIn,
      seconds,
    );
    current.network.bytesOutPerSecond = counterRate(
      previous.network.bytesOut,
      current.network.bytesOut,
      seconds,
    );
    current.disk.readBytesPerSecond = counterRate(
      previous.disk.bytesRead,
      current.disk.bytesRead,
      seconds,
    );
    current.disk.writeBytesPerSecond = counterRate(
      previous.disk.bytesWritten,
      current.disk.bytesWritten,
      seconds,
    );
    for (const [id, currentInterface] of Object.entries(
      current.interfaces ?? {},
    )) {
      const old = previous.interfaces?.[id];
      currentInterface.bytesInPerSecond = counterRate(
        old?.bytesIn,
        currentInterface.bytesIn,
        seconds,
      );
      currentInterface.bytesOutPerSecond = counterRate(
        old?.bytesOut,
        currentInterface.bytesOut,
        seconds,
      );
    }
    for (const [id, currentDevice] of Object.entries(current.devices ?? {})) {
      const old = previous.devices?.[id];
      currentDevice.readBytesPerSecond = counterRate(
        old?.bytesRead,
        currentDevice.bytesRead,
        seconds,
      );
      currentDevice.writeBytesPerSecond = counterRate(
        old?.bytesWritten,
        currentDevice.bytesWritten,
        seconds,
      );
    }
    if (
      seconds > 0 &&
      previous.cpu.usage !== undefined &&
      current.cpu.usage !== undefined &&
      previous.cpu.cores === current.cpu.cores
    ) {
      this.cpuIntegral +=
        ((previous.cpu.usage + current.cpu.usage) / 2) * seconds;
      this.cpuSeconds += seconds;
      current.cpu.averageUsage = this.cpuIntegral / this.cpuSeconds;
    } else {
      this.cpuIntegral = 0;
      this.cpuSeconds = 0;
    }
  }
}
/** Rejects rates across stopped guests, PID changes, identity changes and uptime resets. */
function compatible(previous: VmMetrics, current: VmMetrics): boolean {
  return (
    previous.node === current.node &&
    previous.vmid === current.vmid &&
    previous.status === "running" &&
    current.status === "running" &&
    previous.raw.pid === current.raw.pid &&
    !(
      previous.uptime !== undefined &&
      current.uptime !== undefined &&
      current.uptime < previous.uptime
    )
  );
}
