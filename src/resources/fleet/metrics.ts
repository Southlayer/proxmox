import type { ProxmoxFleet } from "./index.js";
import type { FleetOptions } from "./types.js";
import type { RRDOptions, RRDPoint } from "../metrics/index.js";
import { mapBounded } from "../../shared/concurrency.js";
import { ProxmoxError } from "../../errors.js";
import { optionalNumber } from "../../shared/data.js";
/** Per-resource historical rate evidence; timestamps are native Unix seconds. */
export interface FleetHistorySeries {
  /** Cluster-qualified node. */ cluster: string;
  /** Native node identity. */ node: string;
  /** Unmodified numeric native RRD buckets, including unavailable null fields. */ points: readonly RRDPoint[];
}
/** Aligned aggregate observations never interpolate, fill gaps or sum MAX peaks as simultaneous rates. */
export interface FleetHistoryPoint {
  /** Native bucket timestamp seconds. */ timestamp: number;
  /** Expected series contributors. */ expected: number;
  /** Series with that exact timestamp. */ observed: number;
  /** Sum of node interface receive rates, not unique external traffic. */ bytesInPerSecond?: number;
  /** Sum of node interface transmit rates. */ bytesOutPerSecond?: number;
  /** Native-maxcpu-weighted AVERAGE bucket ratio estimate; not an exact time-weighted ratio under changing capacity. */ cpuUsage?: number;
  /** Sum of complete aligned host used-memory gauges in bytes. */ memoryUsedBytes?: number;
  /** Sum of complete aligned host total-memory gauges in bytes. */ memoryTotalBytes?: number;
}
/** Sums AVERAGE rates only when every series has an exact aligned valid bucket. */
export function aggregateFleetHistory(
  series: readonly FleetHistorySeries[],
  aggregation: "average" | "max" = "average",
): FleetHistoryPoint[] {
  const times = new Set<number>();
  const indices = series.map((item) => {
    const index = new Map<number, RRDPoint | undefined>();
    for (const point of item.points) {
      if (typeof point.time === "number") {
        index.set(point.time, index.has(point.time) ? undefined : point);
      }
    }
    return index;
  });
  for (const item of series) {
    for (const point of item.points) {
      if (typeof point.time === "number") {
        times.add(point.time);
      }
    }
  }
  return [...times]
    .sort((left, right) => left - right)
    .map((timestamp) => {
      const rows = indices.map((index) => index.get(timestamp));
      /** Preserves incomplete aligned measurements rather than replacing them with zero. */
      const sum = (key: string): number | undefined => {
        if (
          aggregation !== "average" ||
          !rows.length ||
          rows.some(
            (row) =>
              typeof row?.[key] !== "number" ||
              !Number.isFinite(row[key]) ||
              row[key] < 0,
          )
        ) {
          return undefined;
        }
        const value = rows.reduce(
          (total, row) =>
            total + (typeof row?.[key] === "number" ? row[key] : 0),
          0,
        );
        return Number.isFinite(value) ? value : undefined;
      };
      const input = sum("netin");
      const output = sum("netout");
      const memoryUsed = sum("memused");
      const memoryTotal = sum("memtotal");
      const cpus = sum("maxcpu");
      let cpuUsage: number | undefined;
      if (
        cpus !== undefined &&
        cpus > 0 &&
        rows.every(
          (row) =>
            typeof row?.cpu === "number" &&
            Number.isFinite(row.cpu) &&
            row.cpu >= 0,
        )
      ) {
        const weighted = rows.reduce(
          (total, row) =>
            total +
            (typeof row?.cpu === "number" && typeof row.maxcpu === "number"
              ? row.cpu * row.maxcpu
              : 0),
          0,
        );
        cpuUsage = weighted / cpus;
      }

      return {
        timestamp,
        expected: series.length,
        observed: rows.filter(Boolean).length,
        ...(input === undefined ? {} : { bytesInPerSecond: input }),
        ...(output === undefined ? {} : { bytesOutPerSecond: output }),
        ...(cpuUsage === undefined ? {} : { cpuUsage }),
        ...(memoryUsed === undefined ? {} : { memoryUsedBytes: memoryUsed }),
        ...(memoryTotal === undefined ? {} : { memoryTotalBytes: memoryTotal }),
      };
    });
}
/** Fleet metrics retain native resource identity, epochs and component timestamps. */
export class FleetMetrics {
  /** Captures an inert registry without polling. */
  constructor(private readonly fleet: ProxmoxFleet) {}
  /** Reuses capacity discovery; guest-start counters stay per resource and are never summed across unrelated epochs. */
  async current(options: FleetOptions = {}) {
    const capacity = await this.fleet.capacity(options);
    const guests = capacity.clusters.flatMap((cluster) =>
      cluster.available
        ? (cluster.value.guestResources ?? []).map((resource) => ({
            cluster: cluster.cluster,
            node: resource.node,
            vmid: resource.vmid,
            type: resource.type,
            timestamp: cluster.timestamp,
            template:
              resource.raw.template === 1 || resource.raw.template === true,
            cpu: {
              usage: resource.cpu,
              cores: optionalNumber(resource.raw, "maxcpu"),
            },
            memory: {
              nativeUsed: resource.mem,
              allocated: resource.maxmem,
              hostUsed: optionalNumber(resource.raw, "memhost"),
              guestUsed: undefined,
            },
            network: {
              bytesIn: optionalNumber(resource.raw, "netin"),
              bytesOut: optionalNumber(resource.raw, "netout"),
              epochUptime: resource.uptime,
            },
            disk: {
              bytesRead: optionalNumber(resource.raw, "diskread"),
              bytesWritten: optionalNumber(resource.raw, "diskwrite"),
            },
            raw: structuredClone(resource.raw),
          }))
        : [],
    );
    const guestEvidenceComplete = capacity.clusters.every(
      (cluster) =>
        cluster.available && cluster.value.guestResources !== undefined,
    );
    return {
      ...capacity,
      guests,
      guestEvidenceComplete,
      counts: {
        qemu: guestEvidenceComplete
          ? guests.filter((guest) => guest.type === "qemu" && !guest.template)
              .length
          : undefined,
        lxc: guestEvidenceComplete
          ? guests.filter((guest) => guest.type === "lxc" && !guest.template)
              .length
          : undefined,
        templates: guestEvidenceComplete
          ? guests.filter((guest) => guest.template).length
          : undefined,
      },
      complete: capacity.clusters.every((cluster) => cluster.available),
      provenance: "ACL-filtered-native-host-and-guest-observations" as const,
    };
  }
  /** Collects bounded native node histories; unavailable nodes remain explicit and suppress incomplete aggregate rates. */
  async history(options: FleetOptions & RRDOptions) {
    const { timeframe, aggregation, ...selection } = options;
    const clusters = await this.fleet.observe(
      async (client, read) =>
        mapBounded(
          await client.nodes.list(read),
          async (node) => {
            try {
              return {
                node: node.node,
                available: true as const,
                points: await client.nodes.get(node.node).metrics.rrd({
                  ...read,
                  timeframe,
                  ...(aggregation === undefined ? {} : { aggregation }),
                }),
              };
            } catch (error) {
              if (read.signal.aborted) {
                throw error;
              }
              return {
                node: node.node,
                available: false as const,
                code:
                  error instanceof ProxmoxError
                    ? error.code
                    : "observation-failed",
              };
            }
          },
          4,
          read.signal,
        ),
      selection,
    );
    const series = clusters.flatMap((cluster) =>
      cluster.available
        ? cluster.value.flatMap((node) =>
            node.available
              ? [
                  {
                    cluster: cluster.cluster,
                    node: node.node,
                    points: node.points,
                  },
                ]
              : [],
          )
        : [],
    );
    const complete = clusters.every(
      (cluster) =>
        cluster.available && cluster.value.every((node) => node.available),
    );
    return {
      clusters,
      series,
      aligned: complete ? aggregateFleetHistory(series, aggregation) : [],
      complete,
      warnings: [
        "native-bucket-timestamps-seconds",
        "network-is-summed-interface-traffic-not-unique-external-traffic",
        "historical-cpu-is-native-maxcpu-weighted-consolidated-bucket-estimate",
      ],
    };
  }
}
