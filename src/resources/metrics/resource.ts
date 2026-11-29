import type { ReadOptions } from "../../shared/data.js";
import type { NodeStatus } from "../nodes/types.js";
import type { ClusterResource } from "../cluster/types.js";
import type { RawApi } from "../../core/client.js";
import { optionalNumber, textField } from "../../shared/data.js";
import { Metrics } from "./rrd.js";
/** Host observation, distinct from guest memory or allocated vCPU totals. */
export interface NodeMetricsObservation {
  /** Native node identity. */ node: string;
  /** Local Unix milliseconds. */ timestamp: number;
  /** Native CPU utilization ratio, logical threads and physical cores. */ cpu: {
    /** Utilization ratio. */ usage: number;
    /** Logical threads. */ logical: number;
    /** Physical cores. */ physical: number;
  };
  /** Native host memory bytes. */ memory: {
    /** Total bytes. */ total: number;
    /** Used host bytes. */ used: number;
    /** Available host bytes. */ available: number;
  };
  /** Unmodified native host status evidence. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Host metrics share the RRD boundary but retain host-specific normalization. */
export class NodeMetrics extends Metrics {
  /** Saves inert path/status reader, reusing existing node response validation. @internal */
  constructor(
    raw: RawApi,
    path: readonly string[],
    private readonly node: string,
    private readonly read: (options: ReadOptions) => Promise<NodeStatus>,
  ) {
    super(raw, path, true);
  }
  /** Collects one native host status observation without guest-side inference or polling. */
  async current(options: ReadOptions = {}): Promise<NodeMetricsObservation> {
    const status = await this.read(options);
    return {
      node: this.node,
      timestamp: Date.now(),
      cpu: {
        usage: status.cpu,
        logical: status.cpuinfo.cpus,
        physical: status.cpuinfo.cores,
      },
      memory: {
        total: status.memory.total,
        used: status.memory.used,
        available: status.memory.available,
      },
      raw: structuredClone(status.raw),
    };
  }
}
/** Container observation; memory is native host cgroup evidence, not QEMU balloon/agent data. */
export interface ContainerMetricsObservation {
  /** Native node. */ node: string;
  /** Container ID. */ vmid: number;
  /** Local Unix milliseconds. */ timestamp: number;
  /** Native container state. */ status: string;
  /** Native CPU utilization ratio. */ cpuUsage?: number | undefined;
  /** Cgroup-observed native memory bytes. */ memoryUsed?: number | undefined;
  /** Configured maximum bytes. */ memoryAllocated?: number | undefined;
  /** Native aggregate cumulative network bytes received. */ networkIn?:
    number | undefined;
  /** Native aggregate cumulative network bytes sent. */ networkOut?:
    number | undefined;
  /** Native aggregate cumulative read bytes. */ diskRead?: number | undefined;
  /** Native aggregate cumulative write bytes. */ diskWritten?:
    number | undefined;
  /** Preserved native status data. */ raw: Readonly<Record<string, unknown>>;
}
/** Container-specific current observation over the existing LXC status/RRD resource. */
export class ContainerMetrics extends Metrics {
  /** Saves an inert status reader; no QEMU guest-agent assumptions. @internal */
  constructor(
    raw: RawApi,
    path: readonly string[],
    private readonly node: string,
    private readonly vmid: number,
    private readonly read: (
      options: ReadOptions,
    ) => Promise<Record<string, unknown>>,
  ) {
    super(raw, path);
  }
  /** Reads one cgroup/native status snapshot; absent fields remain absent. */
  async current(
    options: ReadOptions = {},
  ): Promise<ContainerMetricsObservation> {
    const data = await this.read(options);
    return {
      node: this.node,
      vmid: this.vmid,
      timestamp: Date.now(),
      status: textField(data, "status"),
      cpuUsage: optionalNumber(data, "cpu"),
      memoryUsed: optionalNumber(data, "mem"),
      memoryAllocated: optionalNumber(data, "maxmem"),
      networkIn: optionalNumber(data, "netin"),
      networkOut: optionalNumber(data, "netout"),
      diskRead: optionalNumber(data, "diskread"),
      diskWritten: optionalNumber(data, "diskwrite"),
      raw: structuredClone(data),
    };
  }
}
/** ACL-visible cluster resource snapshot; does not double-count shared storage or average ratios blindly. */
export interface ClusterMetricsObservation {
  /** Local Unix milliseconds; individual remote data can be older. */ timestamp: number;
  /** ACL-visible native resources with their identities and raw evidence. */ resources: readonly ClusterResource[];
  /** Explicitly ACL-filtered, not a guaranteed complete inventory. */ partial: true;
}
/** Cluster observation facade without a fabricated cluster RRD endpoint or hidden fan-out. */
export class ClusterMetrics {
  /** Saves an existing validated cluster resource reader. @internal */
  constructor(
    private readonly read: (options: ReadOptions) => Promise<ClusterResource[]>,
  ) {}
  /** Reads one native cluster resource snapshot with no host/guest detail fan-out. */
  async current(options: ReadOptions = {}): Promise<ClusterMetricsObservation> {
    return {
      timestamp: Date.now(),
      resources: structuredClone(await this.read(options)),
      partial: true,
    };
  }
}
