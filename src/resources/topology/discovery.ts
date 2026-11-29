import type { ProxmoxClient } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { mapBounded } from "../../shared/concurrency.js";
import { ProxmoxError, throwValidationError } from "../../errors.js";
import {
  InfrastructureTopology,
  resourceTopology,
  topologyIdentity,
} from "./index.js";
import type { TopologyNode, TopologyEdge } from "./index.js";
/** Explicit detail families; aggregate discovery remains the backward-compatible default. */
export type TopologySection =
  | "guests"
  | "storage"
  | "network"
  | "sdn"
  | "ceph"
  | "ha"
  | "pools"
  | "hardware"
  | "replication"
  | "fabrics";
/** Explicit bounded native detail collection. */
export interface TopologyDiscoveryOptions extends ReadOptions {
  /** Additional verified inventories; all expands the documented families. */ include?: readonly (
    TopologySection | "all"
  )[];
  /** Maximum per-guest config reads, 1–10000; default 1000. Truncation is reported. */ maxGuestConfigs?: number;
  /** Reject unavailable detail sections rather than returning a partial graph. */ strict?: boolean;
}
/** Finite graph assembly with reference-only vertices distinguished from observed existence. @internal */
class GraphAssembly {
  private readonly nodes = new Map<string, TopologyNode>();
  private readonly edges = new Map<string, TopologyEdge>();
  /** Explicit incomplete/unavailable native observations. */
  readonly warnings: string[] = [];
  /** Saves one cluster identity and wall-clock collection bound. */
  constructor(
    private readonly cluster: string,
    private readonly timestamp: number,
    base: InfrastructureTopology,
  ) {
    const graph = base.toJSON();
    for (const node of graph.nodes) {
      this.nodes.set(node.id, node);
    }
    for (const edge of graph.edges) {
      this.edges.set(JSON.stringify([edge.from, edge.to, edge.type]), edge);
    }
    this.warnings.push(...graph.warnings);
  }
  /** Adds a real observation or explicitly marked native-config reference; never stores raw credentials. */
  vertex(type: string, resource: string, reference = false): string {
    const id = topologyIdentity(this.cluster, type, resource);
    const old = this.nodes.get(id);
    if (!old || (!reference && old.data?.referenceOnly)) {
      this.nodes.set(id, {
        id,
        type,
        cluster: this.cluster,
        resource,
        timestamp: this.timestamp,
        data: { referenceOnly: reference },
      });
    }
    return id;
  }
  /** Records a directly observed native relationship, preserving dependency direction. */
  link(
    from: string,
    to: string,
    type: string,
    provenance: "observed" | "inferred" = "observed",
  ): void {
    this.edges.set(JSON.stringify([from, to, type]), {
      from,
      to,
      type,
      provenance,
      timestamp: this.timestamp,
    });
  }
  /** Returns the immutable graph after collection. */
  build(): InfrastructureTopology {
    return new InfrastructureTopology(
      [...this.nodes.values()],
      [...this.edges.values()],
      this.warnings,
    );
  }
}
/** Reads an unambiguous native compound option without guessing malformed/doubled fields. */
function compound(value: string, key: string): string | undefined {
  const items = value.split(",").filter((item) => item.startsWith(`${key}=`));
  return items.length === 1 ? items[0]?.slice(key.length + 1) : undefined;
}
/** Extracts an explicit native primary volume value, supporting the named file form too. */
function volume(value: string): string | undefined {
  const first = value.split(",")[0];
  if (!first) {
    return undefined;
  }
  if (first.startsWith("file=")) {
    return first.slice(5);
  }
  return first.includes("=") ? undefined : first;
}
/** Collects only explicit verified native relationships, reporting every failed optional inventory. */
export async function discoverTopology(
  client: ProxmoxClient,
  cluster: string,
  options: TopologyDiscoveryOptions = {},
): Promise<InfrastructureTopology> {
  const families: readonly TopologySection[] = [
    "guests",
    "storage",
    "network",
    "sdn",
    "ceph",
    "ha",
    "pools",
    "hardware",
    "replication",
    "fabrics",
  ];
  const requested = options.include ?? [];
  const limit = options.maxGuestConfigs ?? 1000;
  if (
    !Array.isArray(requested) ||
    requested.some(
      (section) => section !== "all" && !families.includes(section),
    ) ||
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    limit > 10000
  ) {
    throwValidationError("parameters", "format");
  }
  const selected = new Set<TopologySection>(
    requested.includes("all")
      ? families
      : requested.filter(
          (section): section is TopologySection => section !== "all",
        ),
  );
  const read: ReadOptions = options.signal ? { signal: options.signal } : {};
  const timestamp = Date.now();
  const resources = await client.cluster.resources(read);
  const graph = new GraphAssembly(
    cluster,
    timestamp,
    resourceTopology(cluster, resources, timestamp),
  );
  /** Runs an optional finite detail inventory; errors never imply resource deletion or an empty successful graph. */
  const section = async (
    name: string,
    collect: () => Promise<void>,
  ): Promise<void> => {
    try {
      await collect();
    } catch (error) {
      if (options.signal?.aborted) {
        throw error;
      }
      if (options.strict) {
        throw new ProxmoxError(
          "response",
          "Topology detail collection failed.",
        );
      }
      graph.warnings.push(
        `unavailable:${name}:${error instanceof ProxmoxError ? error.code : "observation-failed"}`,
      );
    }
  };
  const nodeNames = resources
    .filter((resource) => resource.type === "node")
    .flatMap((resource) =>
      resource.node
        ? [resource.node]
        : resource.id.startsWith("node/")
          ? [resource.id.slice(5)]
          : [],
    );
  const stores = new Map<string, string>();
  const vnets = new Map<string, string>();
  if (selected.has("storage")) {
    await section("storage", async () => {
      await mapBounded(
        nodeNames,
        async (node) =>
          section(`storage:${node}`, async () => {
            for (const store of await client.nodes
              .get(node)
              .storage.list(read)) {
              const id = graph.vertex(
                "storage",
                store.shared
                  ? `storage/${store.id}`
                  : `storage/${node}/${store.id}`,
              );
              stores.set(`${node}/${store.id}`, id);
              if (!store.shared) {
                graph.link(
                  id,
                  graph.vertex("node", `node/${node}`),
                  "located-on",
                );
              }
            }
          }),
        4,
        options.signal,
      );
    });
  }
  if (selected.has("storage")) {
    await section("storage-config-relationships", async () => {
      const definitions = await client.storage.list(read);
      await mapBounded(
        definitions,
        async (definition) =>
          section(`storage-config:${definition.id}`, async () => {
            if (definition.type !== "rbd" && definition.type !== "cephfs") {
              return;
            }
            const views = [...stores]
              .filter(([key]) => key.endsWith(`/${definition.id}`))
              .map(([, id]) => id);
            if (!views.length) {
              return;
            }
            const reference = definition.type === "rbd" ? "pool" : "fs-name";
            const config =
              typeof definition.raw[reference] === "string"
                ? definition
                : await client.storage.get(definition.id).config(read);
            if (config.type === "rbd" && typeof config.raw.pool === "string") {
              for (const id of views) {
                graph.link(
                  id,
                  graph.vertex(
                    "ceph-pool-reference",
                    `${definition.id}/${config.raw.pool}`,
                    true,
                  ),
                  "native-rbd-pool-reference",
                );
              }
            }
            if (
              config.type === "cephfs" &&
              typeof config.raw["fs-name"] === "string"
            ) {
              for (const id of views) {
                graph.link(
                  id,
                  graph.vertex(
                    "ceph-filesystem-reference",
                    `${definition.id}/${config.raw["fs-name"]}`,
                    true,
                  ),
                  "native-cephfs-reference",
                );
              }
            }
          }),
        4,
        options.signal,
      );
    });
  }
  if (selected.has("sdn")) {
    await section("sdn", async () => {
      const zones = await client.sdn.zones.list(read);
      for (const zone of zones) {
        const id = graph.vertex("sdn-zone", zone.id);
        if (typeof zone.raw.controller === "string") {
          graph.link(
            id,
            graph.vertex("sdn-controller", zone.raw.controller, true),
            "uses-controller",
          );
        }
        const secondary = zone.raw["secondary-controllers"];
        if (typeof secondary === "string") {
          for (const controller of secondary.split(/[,\s]+/).filter(Boolean)) {
            graph.link(
              id,
              graph.vertex("sdn-controller", controller, true),
              "uses-secondary-controller",
            );
          }
        }
      }
      for (const vnet of await client.sdn.vnets.list(read)) {
        const id = graph.vertex("vnet", vnet.id);
        vnets.set(vnet.id, id);
        if (typeof vnet.raw.zone === "string") {
          graph.link(
            id,
            graph.vertex("sdn-zone", vnet.raw.zone, true),
            "belongs-to-zone",
          );
        }
        await section(`subnets:${vnet.id}`, async () => {
          for (const subnet of await client.sdn.vnets
            .get(vnet.id)
            .subnets.list(read)) {
            graph.link(
              graph.vertex("subnet", `${vnet.id}/${subnet.id}`),
              id,
              "belongs-to-vnet",
            );
          }
        });
      }
    });
  }
  if (selected.has("sdn")) {
    await section("controller-relationships", async () => {
      for (const controller of await client.sdn.controllers.list(read)) {
        const id = graph.vertex("sdn-controller", controller.id);
        for (const key of ["route-map-in", "route-map-out"]) {
          const map = controller.raw[key];
          if (typeof map === "string") {
            graph.link(id, graph.vertex("route-map", map, true), key);
          }
        }
        if (typeof controller.raw.fabric === "string") {
          graph.link(
            id,
            graph.vertex("fabric", controller.raw.fabric, true),
            "uses-underlay-fabric",
          );
        }
        if (typeof controller.raw.node === "string") {
          const node = controller.raw.node;
          const interfaces = controller.raw["isis-ifaces"];
          if (typeof interfaces === "string") {
            for (const name of interfaces.split(/[,\s]+/).filter(Boolean)) {
              graph.link(
                id,
                graph.vertex("network", `${node}/${name}`, true),
                "uses-interface",
              );
            }
          }
          if (typeof controller.raw.loopback === "string") {
            graph.link(
              id,
              graph.vertex(
                "network",
                `${node}/${controller.raw.loopback}`,
                true,
              ),
              "uses-loopback",
            );
          }
          graph.link(
            id,
            graph.vertex("node", `node/${controller.raw.node}`, true),
            "configured-on",
          );
        }
      }
    });
    await section("routing-policy-relationships", async () => {
      for (const policy of await client.sdn.prefixLists.list(read)) {
        if (typeof policy.id === "string") {
          graph.vertex("prefix-list", policy.id);
        }
      }
      const maps = await client.sdn.routeMaps.list(read);
      for (const policy of maps) {
        if (typeof policy.id === "string") {
          graph.vertex("route-map", policy.id);
        }
      }
      if (maps.length) {
        for (const entry of await client.sdn.routeMaps.entries(read)) {
          const name = entry["route-map-id"];
          if (typeof name !== "string") {
            continue;
          }
          const id = graph.vertex("route-map", name);
          if ("call" in entry && typeof entry.call === "string") {
            graph.link(
              id,
              graph.vertex("route-map", entry.call, true),
              "calls-route-map",
            );
          }
          if ("match" in entry && Array.isArray(entry.match)) {
            for (const match of entry.match) {
              if (typeof match !== "string") {
                continue;
              }
              const key = compound(match, "key");
              const value = compound(match, "value");
              if (key?.endsWith("-prefix-list") && value) {
                graph.link(
                  id,
                  graph.vertex("prefix-list", value, true),
                  "matches-prefix-list",
                );
              }
            }
          }
        }
      }
    });
  }
  if (selected.has("network")) {
    await mapBounded(
      nodeNames,
      async (node) =>
        section(`network:${node}`, async () => {
          for (const iface of await client.nodes.get(node).network.list(read)) {
            if (!iface.iface) {
              continue;
            }
            const id = graph.vertex("network", `${node}/${iface.iface}`);
            graph.link(id, graph.vertex("node", `node/${node}`), "located-on");
            for (const key of [
              "bridge_ports",
              "slaves",
              "ovs_ports",
              "ovs_bonds",
            ]) {
              const members = iface.raw[key];
              const names =
                typeof members === "string"
                  ? members.split(/\s+/).filter(Boolean)
                  : [];
              for (const member of names) {
                graph.link(
                  id,
                  graph.vertex("network", `${node}/${member}`, true),
                  "interface-member",
                );
              }
            }
          }
        }),
      4,
      options.signal,
    );
  }
  if (selected.has("guests")) {
    const guests = resources
      .filter(
        (resource) =>
          (resource.type === "qemu" || resource.type === "lxc") &&
          resource.vmid !== undefined &&
          resource.node !== undefined,
      )
      .sort((left, right) => {
        if (left.id < right.id) {
          return -1;
        }
        if (left.id > right.id) {
          return 1;
        }
        return 0;
      });
    if (guests.length > limit) {
      graph.warnings.push("incomplete:guest-config-limit");
    }
    await mapBounded(
      guests.slice(0, limit),
      async (guest) =>
        section(`guest:${guest.id}`, async () => {
          if (guest.vmid === undefined || !guest.node) {
            return;
          }
          const node = client.nodes.get(guest.node);
          const config =
            guest.type === "qemu"
              ? (await node.qemu.get(guest.vmid).config.desired(read)).raw
              : await node.lxc.get(guest.vmid).config.get(read);
          const id = graph.vertex(guest.type, guest.id);
          for (const [key, value] of Object.entries(config)) {
            if (typeof value !== "string") {
              continue;
            }
            if (
              /^(?:scsi|sata|ide|virtio|efidisk|tpmstate|mp)\d+$/.test(key) ||
              key === "rootfs"
            ) {
              const disk = graph.vertex("disk", `${guest.id}/${key}`);
              graph.link(id, disk, "attached-disk");
              const native = volume(value);
              const storage = native?.split(":")[0];
              if (storage && native?.includes(":")) {
                graph.link(
                  disk,
                  stores.get(`${guest.node}/${storage}`) ??
                    graph.vertex(
                      "storage",
                      `storage/${guest.node}/${storage}`,
                      true,
                    ),
                  "stored-on",
                );
              }
            }
            if (/^net\d+$/.test(key)) {
              const nic = graph.vertex("guest-interface", `${guest.id}/${key}`);
              graph.link(id, nic, "attached-interface");
              const bridge = compound(value, "bridge");
              if (bridge) {
                const hostBridge = graph.vertex(
                  "network",
                  `${guest.node}/${bridge}`,
                  true,
                );
                graph.link(nic, hostBridge, "connected-to");
                const vnet = vnets.get(bridge);
                if (vnet) {
                  graph.link(hostBridge, vnet, "implements-vnet");
                }
              }
            }
            if (/^hostpci\d+$/.test(key) || /^usb\d+$/.test(key)) {
              const mapping = compound(value, "mapping");
              if (mapping) {
                graph.link(
                  id,
                  graph.vertex(
                    key.startsWith("hostpci") ? "pci-mapping" : "usb-mapping",
                    mapping,
                    true,
                  ),
                  "uses-mapping",
                );
              }
            }
          }
        }),
      4,
      options.signal,
    );
  }
  if (selected.has("pools")) {
    await section("pools", async () => {
      for (const pool of await client.pools.list(read)) {
        if (typeof pool.poolid !== "string") {
          continue;
        }
        const id = graph.vertex("pool", pool.poolid);
        for (const member of await client.pools
          .get(pool.poolid)
          .members.list(read)) {
          if (
            typeof member.id === "string" &&
            typeof member.type === "string"
          ) {
            graph.link(
              graph.vertex(member.type, member.id, true),
              id,
              "pool-member",
            );
          }
        }
      }
    });
  }
  if (selected.has("ha")) {
    await section("ha", async () => {
      for (const resource of await client.ha.resources.list(read)) {
        if (typeof resource.sid !== "string") {
          continue;
        }
        const match = /^(vm|ct):(\d+)$/.exec(resource.sid);
        const id = graph.vertex("ha-resource", resource.sid);
        if (match) {
          const type = match[1] === "vm" ? "qemu" : "lxc";
          graph.link(
            graph.vertex(type, `${type}/${match[2]}`, true),
            id,
            "ha-managed-by",
          );
        }
      }
    });
  }
  if (selected.has("hardware")) {
    for (const kind of ["pci", "usb"] as const) {
      await section(`hardware:${kind}`, async () => {
        for (const mapping of await client.hardware[kind].list(read)) {
          if (typeof mapping.id === "string") {
            graph.vertex(`${kind}-mapping`, mapping.id);
          }
        }
      });
    }
  }
  if (selected.has("replication")) {
    await section("replication", async () => {
      for (const job of await client.replication.list(read)) {
        if (typeof job.id !== "string") {
          continue;
        }
        const id = graph.vertex("replication-job", job.id);
        const vmid = job.id.split("-")[0];
        const guest = resources.find(
          (resource) => String(resource.vmid) === vmid,
        );
        if (guest) {
          graph.link(id, graph.vertex(guest.type, guest.id), "replicates");
        }
        if (typeof job.target === "string") {
          graph.link(
            id,
            graph.vertex("node", `node/${job.target}`, true),
            "replication-target",
          );
        }
      }
    });
  }
  if (selected.has("fabrics")) {
    await section("fabrics", async () => {
      const all = await client.sdn.fabrics.all(read);
      if (Array.isArray(all.fabrics)) {
        for (const fabric of all.fabrics) {
          if (
            fabric &&
            typeof fabric === "object" &&
            "id" in fabric &&
            typeof fabric.id === "string"
          ) {
            const id = graph.vertex("fabric", fabric.id);
            if (
              "route_filter" in fabric &&
              typeof fabric.route_filter === "string"
            ) {
              graph.link(
                id,
                graph.vertex("prefix-list", fabric.route_filter, true),
                "filters-routes",
              );
            }
            if (
              "redistribute" in fabric &&
              Array.isArray(fabric.redistribute)
            ) {
              for (const rule of fabric.redistribute) {
                const map =
                  typeof rule === "string"
                    ? compound(rule, "route-map")
                    : undefined;
                if (map) {
                  graph.link(
                    id,
                    graph.vertex("route-map", map, true),
                    "redistributes-with-route-map",
                  );
                }
              }
            }
            if ("zone" in fabric && typeof fabric.zone === "string") {
              graph.link(
                id,
                graph.vertex("sdn-zone", fabric.zone, true),
                "uses-vrf-zone",
              );
            }
          }
        }
      }
      if (Array.isArray(all.nodes)) {
        for (const node of all.nodes) {
          if (
            node &&
            typeof node === "object" &&
            "fabric_id" in node &&
            "node_id" in node &&
            typeof node.fabric_id === "string" &&
            typeof node.node_id === "string"
          ) {
            const external = "role" in node && node.role === "external";
            const member = graph.vertex(
              "fabric-node",
              `${node.fabric_id}/${node.node_id}`,
            );
            graph.link(
              member,
              graph.vertex("fabric", node.fabric_id, true),
              "belongs-to-fabric",
            );
            if (!external) {
              graph.link(
                graph.vertex("node", `node/${node.node_id}`, true),
                graph.vertex("fabric", node.fabric_id, true),
                "fabric-member",
              );
              graph.link(
                member,
                graph.vertex("node", `node/${node.node_id}`, true),
                "configured-on",
              );
              if ("interfaces" in node && Array.isArray(node.interfaces)) {
                for (const entry of node.interfaces) {
                  const name =
                    typeof entry === "string"
                      ? compound(entry, "name")
                      : undefined;
                  if (name) {
                    graph.link(
                      member,
                      graph.vertex("network", `${node.node_id}/${name}`, true),
                      "uses-interface",
                    );
                  }
                }
              }
            }
          }
        }
      }
    });
  }
  if (selected.has("ceph")) {
    await section("ceph", async () => {
      const requester = nodeNames[0];
      if (!requester) {
        throw new ProxmoxError(
          "response",
          "No observed node for Ceph topology.",
        );
      }
      const tree = await client.nodes.get(requester).ceph.osds.tree(read);
      for (const osd of tree.osds) {
        const id = graph.vertex("ceph-osd", String(osd.id));
        if (osd.host) {
          graph.link(id, graph.vertex("ceph-host", osd.host), "crush-host");
          if (nodeNames.includes(osd.host)) {
            graph.link(
              graph.vertex("ceph-host", osd.host),
              graph.vertex("node", `node/${osd.host}`),
              "observed-host-name-match",
              "inferred",
            );
          }
        }
      }
      for (const pool of await client.nodes
        .get(requester)
        .ceph.pools.list(read)) {
        graph.vertex("ceph-pool", pool.name);
      }
    });
  }
  return graph.build();
}
