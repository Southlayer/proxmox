import type { ProxmoxClient } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { optionalNumber } from "../../shared/data.js";
import { ProxmoxCancellationError, ProxmoxError } from "../../errors.js";
import type {
  CapacityProvider,
  CapacitySnapshot,
  NodeCapacity,
} from "./types.js";

/** Single-cluster provider with bounded node workers; no placement/execution side effects. */
export class PveCapacityProvider implements CapacityProvider {
  /** Saves independent client and application cluster identity without network access. */
  constructor(
    private readonly client: ProxmoxClient,
    private readonly cluster = "local",
  ) {}
  /** Collects visible allocations, host status, maintenance and node storage with at most four active node workers. */
  async snapshot(options: ReadOptions = {}): Promise<CapacitySnapshot> {
    const nodes = await this.client.nodes.list(options);
    const guests = await this.client.cluster.guests(options);
    let maintenance: Record<string, unknown>[] = [];
    const warnings = [
      "allocations-are-ACL-filtered-not-guaranteed-complete",
      "virtual-disk-allocation-and-guest-memory-not-inventoried",
    ];
    try {
      maintenance = await this.client.ha.status(options);
    } catch (error) {
      if (
        options.signal?.aborted ||
        (error instanceof ProxmoxError &&
          (error.code === "closed" || error.code === "cancelled"))
      ) {
        throw error;
      }
      warnings.push("HA-maintenance-evidence-unavailable");
    }
    const observations: NodeCapacity[] = [];
    let cursor = 0;
    /** Processes independent nodes sequentially within one bounded worker. */
    const worker = async (): Promise<void> => {
      while (cursor < nodes.length) {
        if (options.signal?.aborted) {
          throw new ProxmoxCancellationError();
        }
        const info = nodes[cursor++];
        if (!info) {
          continue;
        }
        const local = guests.filter(
          (guest) =>
            guest.node === info.node &&
            guest.raw.template !== 1 &&
            guest.raw.template !== true,
        );
        const entry: NodeCapacity = {
          cluster: this.cluster,
          node: info.node,
          timestamp: Date.now(),
          online: info.status === "online",
          storage: [],
          guests: local.length,
          warnings: [],
        };
        const lrm = maintenance.find(
          (item) => item.type === "lrm" && item.node === info.node,
        );
        if (
          lrm &&
          (lrm["maintenance-requested"] === 0 ||
            lrm["maintenance-requested"] === 1)
        ) {
          entry.maintenance =
            lrm["maintenance-requested"] === 1 ||
            lrm["maintenance-request-queued"] === 1;
        }
        const cpus = local.map((guest) => optionalNumber(guest.raw, "maxcpu"));
        const memory = local.map((guest) => guest.maxmem);
        if (cpus.every((value) => value !== undefined)) {
          entry.allocatedCpus = cpus.reduce<number>(
            (sum, value) => sum + (value ?? 0),
            0,
          );
        }
        if (memory.every((value) => value !== undefined)) {
          entry.allocatedMemoryBytes = memory.reduce<number>(
            (sum, value) => sum + (value ?? 0),
            0,
          );
        }
        if (entry.online) {
          try {
            const node = this.client.nodes.get(info.node);
            const status = await node.status(options);
            entry.physicalCores = status.cpuinfo.cores;
            entry.logicalCpus = status.cpuinfo.cpus;
            entry.cpuUsage = status.cpu;
            entry.memoryBytes = status.memory.total;
            entry.hostMemoryUsedBytes = status.memory.used;
            entry.cpuModels = [status.cpuinfo.model];
            const storage = await node.storage.list(options);
            entry.storage = storage.map((item) => ({
              id: item.id,
              backend: item.type,
              shared: item.shared,
              available: item.active === true && item.enabled !== false,
              totalBytes: item.totalBytes,
              availableBytes: item.availableBytes,
            }));
            const networks = await node.network.list(options);
            entry.networks = networks
              .filter(
                (item) => item.active === true && item.iface !== undefined,
              )
              .map((item) => item.iface ?? "");
            entry.timestamp = Date.now();
          } catch (error) {
            if (
              options.signal?.aborted ||
              (error instanceof ProxmoxError &&
                (error.code === "closed" || error.code === "cancelled"))
            ) {
              throw error;
            }
            entry.warnings = ["node-observation-partially-unavailable"];
          }
        }
        observations.push(entry);
      }
    };
    await Promise.all(
      Array.from({ length: Math.min(4, nodes.length) }, worker),
    );
    return { nodes: observations, warnings };
  }
}
