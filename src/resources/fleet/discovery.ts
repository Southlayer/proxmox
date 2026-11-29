import type { ProxmoxFleet } from "./index.js";
import type { FleetOptions } from "./types.js";
/** Native aggregate categories; no per-guest calls for ordinary discovery. */
export type FleetResourceType = "qemu" | "lxc" | "node" | "storage" | "sdn";
/** Qualified resource discovery and explicit guest lookup. */
export class FleetDiscovery {
  /** Retains registry/type without contacting any cluster. */
  constructor(
    private readonly fleet: ProxmoxFleet,
    private readonly type: FleetResourceType,
  ) {}
  /** Collects ACL-visible native aggregate records; failed clusters remain explicit observations. */
  list(options: FleetOptions = {}) {
    return this.fleet.observe(async (client, readOptions) => {
      const resources = await client.cluster.resources(readOptions);
      return resources.filter((resource) => resource.type === this.type);
    }, options);
  }
}
