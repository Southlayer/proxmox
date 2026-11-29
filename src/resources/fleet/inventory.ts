import type { ProxmoxFleet } from "./index.js";
import type { FleetOptions } from "./types.js";
import { mapBounded } from "../../shared/concurrency.js";
import { ProxmoxError } from "../../errors.js";
/** Explicit per-node partial inventory observation; absence never implies an empty successful inventory. */
export type NodeInventory<T> = {
  /** Native node identity, additionally qualified by the outer Fleet observation. */ node: string;
} & (
  | {
      /** Successful native collection. */ available: true;
      /** Native inventory. */ value: T;
    }
  | {
      /** Node unavailable or permission-limited. */ available: false;
      /** Safe error category only. */ code: string;
    }
);
/** Additional Fleet collections use existing verified resources without speculative aggregate endpoints. */
export class FleetInventory {
  /** Saves the inert application registry. */
  constructor(private readonly fleet: ProxmoxFleet) {}
  /** Lists compute templates through native aggregate flags, preserving outer cluster identities. */
  templates(options: FleetOptions = {}) {
    return this.fleet.observe(
      (client, read) => client.templates.list(read),
      options,
    );
  }
  /** Lists native image content on an explicitly requested node/storage across selected clusters. */
  images(
    scope: Omit<import("../storage/catalog.js").ImageCatalogOptions, "signal">,
    options: FleetOptions = {},
  ) {
    return this.fleet.observe(
      (client, read) => client.images.list({ ...scope, ...read }),
      options,
    );
  }
  /** Lists native resource pools per cluster. */
  pools(options: FleetOptions = {}) {
    return this.fleet.observe(
      (client, read) => client.pools.list(read),
      options,
    );
  }
  /** Lists cluster native task history, not an SDK job database. */
  tasks(options: FleetOptions = {}) {
    return this.fleet.observe(
      (client, read) => client.tasks.list(read),
      options,
    );
  }
  /** Lists native SDN configuration explicitly, retaining family boundaries. */
  sdn(options: FleetOptions = {}) {
    return this.fleet.observe(
      async (client, read) => ({
        zones: await client.sdn.zones.list(read),
        vnets: await client.sdn.vnets.list(read),
        controllers: await client.sdn.controllers.list(read),
        ipam: await client.sdn.ipams.list(read),
      }),
      options,
    );
  }
  /** Lists native host interfaces per node with bounded concurrency and explicit partial results. */
  networks(options: FleetOptions = {}) {
    return this.nodes(
      (client, node, read) => client.nodes.get(node).network.list(read),
      options,
    );
  }
  /** Lists native node capability observations; missing permissions remain explicit failures. */
  capabilities(options: FleetOptions = {}) {
    return this.nodes(
      (client, node, read) => client.nodes.get(node).system.capabilities(read),
      options,
    );
  }
  /** Collects verified per-node resources using existing discovery and safe failure envelopes. */
  private nodes<T>(
    read: (
      client: import("../../core/client.js").ProxmoxClient,
      node: string,
      options: import("../../shared/data.js").ReadOptions,
    ) => Promise<T>,
    options: FleetOptions,
  ) {
    return this.fleet.observe(
      async (client, readOptions) =>
        mapBounded(
          await client.nodes.list(readOptions),
          async (node): Promise<NodeInventory<T>> => {
            try {
              return {
                node: node.node,
                available: true,
                value: await read(client, node.node, readOptions),
              };
            } catch (error) {
              if (readOptions.signal.aborted) {
                throw error;
              }
              return {
                node: node.node,
                available: false,
                code:
                  error instanceof ProxmoxError
                    ? error.code
                    : "observation-failed",
              };
            }
          },
          4,
          readOptions.signal,
        ),
      options,
    );
  }
}
