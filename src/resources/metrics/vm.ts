import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { Metrics } from "./rrd.js";
import { MetricsSampler, samplingClock } from "./sampling.js";
import type { SamplingClock } from "./sampling.js";
import { normalizeVmHistory, normalizeVmMetrics } from "./vm-normalization.js";
import type {
  VmMetrics,
  VmHistoryOptions,
  VmHistoryPoint,
  MetricsWatchOptions,
} from "./vm-types.js";

/** QEMU-specific observations over the existing RRD transport; no guest commands or hidden agent reads. */
export class VMMetrics extends Metrics {
  /** Retains inert scope and client lifecycle resolver. @internal */
  constructor(
    private readonly api: RawApi,
    private readonly scopePath: readonly string[],
    private readonly node: string,
    private readonly vmid: number,
    private readonly closed: () => AbortSignal,
    private readonly clock: SamplingClock = samplingClock,
  ) {
    super(api, scopePath);
  }
  /** Reads one full native status response; requires VM.Audit. No polling or extra guest-agent requests. */
  async current(options: ReadOptions = {}): Promise<VmMetrics> {
    operationParameters(options, {});
    return normalizeVmMetrics(
      await this.api.get([...this.scopePath, "status", "current"], options),
      this.node,
      this.vmid,
      this.clock.wall(),
    );
  }
  /** Reads consolidated historical buckets in chronological order; untimed gaps sort last, stably. */
  async history(options: VmHistoryOptions): Promise<VmHistoryPoint[]> {
    operationParameters(options, {
      timeframe: ["hour", "day", "week", "month", "year"],
      cf: ["AVERAGE", "MAX"],
    });
    const points = await this.rrd({
      timeframe: options.timeframe,
      aggregation: options.cf === "MAX" ? "max" : "average",
      ...(options.signal ? { signal: options.signal } : {}),
    });
    return points
      .map(normalizeVmHistory)
      .sort(
        (left, right) =>
          (left.timestamp ?? Infinity) - (right.timestamp ?? Infinity),
      );
  }
  /** Starts an explicit demand-driven polling iterator; failures terminate without retry, and break releases local resources. */
  watch(options: MetricsWatchOptions = {}): AsyncIterableIterator<VmMetrics> {
    return new MetricsSampler(
      (signal) => this.current({ signal }),
      options,
      this.closed(),
      this.clock,
    );
  }
}
