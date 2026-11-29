/** Qualified observed infrastructure graphs. @module @southlayer/proxmox/topology */
import { throwValidationError } from "../../errors.js";
import type { ClusterResource } from "../cluster/types.js";
/** Stable graph vertex; custom types allow verified additional native inventories. */
export interface TopologyNode {
  /** Cluster-qualified stable graph identity. */ id: string;
  /** Native or application resource type. */ type: string;
  /** Independent cluster identity. */ cluster: string;
  /** Resource identifier within cluster. */ resource: string;
  /** Wall-clock observation milliseconds. */ timestamp: number;
  /** Safe caller-selected observations; do not attach credentials. */ data?: Readonly<
    Record<string, unknown>
  >;
}
/** Direction points from a resource to an observed dependency. */
export interface TopologyEdge {
  /** Dependent vertex. */ from: string;
  /** Dependency vertex. */ to: string;
  /** Native relationship semantics. */ type: string;
  /** Observed or explicitly inferred evidence. */ provenance:
    "observed" | "inferred";
  /** Wall-clock observation milliseconds. */ timestamp: number;
}
/** Explicit cluster-qualified graph lookup; numeric guest IDs resolve native type/VMID keys. */
export interface TopologyIdentity {
  /** Application cluster identity. */ cluster: string;
  /** Native graph resource type. */ type: string;
  /** Native resource identifier or guest VMID. */ id: string | number;
}
/** Immutable snapshot graph; impact is potential dependency reachability, never outage prediction. */
export class InfrastructureTopology {
  private readonly vertices: readonly TopologyNode[];
  private readonly relationshipData: readonly TopologyEdge[];
  /** Copies a finite graph and validates identities and edge endpoints. */
  constructor(
    nodes: readonly TopologyNode[],
    edges: readonly TopologyEdge[],
    private readonly warnings: readonly string[] = [],
  ) {
    if (
      nodes.length > 100000 ||
      edges.length > 500000 ||
      new Set(nodes.map((node) => node.id)).size !== nodes.length
    ) {
      throwValidationError("parameters", "range");
    }
    const ids = new Set(nodes.map((node) => node.id));
    if (edges.some((edge) => !ids.has(edge.from) || !ids.has(edge.to))) {
      throwValidationError("parameters", "format");
    }
    this.vertices = structuredClone(nodes);
    this.relationshipData = structuredClone(edges);
    this.warnings = [...warnings];
  }
  /** Returns a defensive JSON-compatible graph and partial-observation diagnostics. */
  toJSON() {
    return {
      nodes: structuredClone(this.vertices),
      edges: structuredClone(this.relationshipData),
      warnings: [...this.warnings],
    };
  }
  /** Traverses dependency direction with bounded visited state and cycle protection. */
  dependencies(id: string | TopologyIdentity): TopologyNode[] {
    return this.traverse(this.resolve(id), false);
  }
  /** Traverses reverse dependencies for potential maintenance impact, not guaranteed outages. */
  impact(id: string | TopologyIdentity): TopologyNode[] {
    return this.traverse(this.resolve(id), true);
  }
  /** Returns an induced subgraph; removes edges whose endpoints were filtered out. */
  filter(predicate: (node: TopologyNode) => boolean): InfrastructureTopology {
    const nodes = this.vertices.filter((node) =>
      predicate(structuredClone(node)),
    );
    const ids = new Set(nodes.map((node) => node.id));
    return new InfrastructureTopology(
      nodes,
      this.relationshipData.filter(
        (edge) => ids.has(edge.from) && ids.has(edge.to),
      ),
      this.warnings,
    );
  }
  /** Returns incident relationships so callers can inspect native/inferred provenance. */
  relationships(id: string | TopologyIdentity): TopologyEdge[] {
    const key = this.resolve(id);
    return this.relationshipData
      .filter((edge) => edge.from === key || edge.to === key)
      .map((edge) => structuredClone(edge));
  }
  /** Reports potential impact with relationship evidence, never guaranteed outage prediction. */
  impactAnalysis(id: string | TopologyIdentity) {
    const key = this.resolve(id);
    const nodes = this.traverse(key, true);
    const identities = new Set([key, ...nodes.map((node) => node.id)]);
    return {
      nodes,
      edges: this.relationshipData
        .filter((edge) => identities.has(edge.from) && identities.has(edge.to))
        .map((edge) => structuredClone(edge)),
      warnings: [...this.warnings, "potential-impact-not-outage-prediction"],
    };
  }
  /** Filters relationships while preserving explicit isolated vertices and diagnostics. */
  filterEdges(
    predicate: (edge: TopologyEdge) => boolean,
  ): InfrastructureTopology {
    return new InfrastructureTopology(
      this.vertices,
      this.relationshipData.filter((edge) => predicate(structuredClone(edge))),
      this.warnings,
    );
  }
  /** Resolves a qualified identity without matching an ambiguous resource in another cluster. */
  private resolve(identity: string | TopologyIdentity): string {
    if (typeof identity === "string") {
      return identity;
    }
    const resource = String(identity.id);
    const matches = this.vertices.filter(
      (node) =>
        node.cluster === identity.cluster &&
        node.type === identity.type &&
        (node.resource === resource ||
          node.resource === `${identity.type}/${resource}`),
    );
    if (matches.length > 1) {
      throwValidationError("parameters", "format");
    }
    return (
      matches[0]?.id ??
      topologyIdentity(identity.cluster, identity.type, resource)
    );
  }
  /** Builds a finite adjacency index for one explicitly requested traversal. */
  private traverse(id: string, reverse: boolean): TopologyNode[] {
    const adjacency = new Map<string, string[]>();
    for (const edge of this.relationshipData) {
      const from = reverse ? edge.to : edge.from;
      const to = reverse ? edge.from : edge.to;
      const next = adjacency.get(from) ?? [];
      next.push(to);
      adjacency.set(from, next);
    }
    const visited = new Set([id]);
    const queue = [id];
    for (let position = 0; position < queue.length; position += 1) {
      for (const next of adjacency.get(queue[position] ?? "") ?? []) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
    return this.vertices
      .filter((node) => node.id !== id && visited.has(node.id))
      .map((node) => structuredClone(node));
  }
}
/** Encodes identity tuples without delimiter collision across clusters. */
export function topologyIdentity(
  cluster: string,
  type: string,
  resource: string,
): string {
  return JSON.stringify([cluster, type, resource]);
}
/** Constructs only relationships established by native aggregate resource node placement. */
export function resourceTopology(
  cluster: string,
  resources: readonly ClusterResource[],
  timestamp = Date.now(),
): InfrastructureTopology {
  const nodes: TopologyNode[] = [];
  const edges: TopologyEdge[] = [];
  const ids = new Set<string>();
  /** Adds one observed vertex while deduplicating shared node references. */
  const add = (type: string, resource: string): string => {
    const id = topologyIdentity(cluster, type, resource);
    if (!ids.has(id)) {
      ids.add(id);
      nodes.push({ id, type, cluster, resource, timestamp });
    }
    return id;
  };
  const root = add("cluster", cluster);
  for (const resource of resources) {
    const id = add(resource.type, resource.id);
    edges.push({
      from: id,
      to: root,
      type: "cluster-member",
      provenance: "observed",
      timestamp,
    });
    if (resource.node && resource.type !== "node") {
      const host = add("node", `node/${resource.node}`);
      edges.push({
        from: id,
        to: host,
        type: "located-on",
        provenance: "observed",
        timestamp,
      });
    }
  }
  return new InfrastructureTopology(nodes, edges, [
    "ACL-filtered-aggregate-inventory",
    "unobserved-relationships-omitted",
  ]);
}

export { discoverTopology } from "./discovery.js";
export type { TopologyDiscoveryOptions, TopologySection } from "./discovery.js";
