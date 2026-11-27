/** Native version information for the node answering the request, not a cluster-wide guarantee. */
export interface ProxmoxVersion {
  /** Full pve-manager version. */
  version: string;
  /** PVE point release. */
  release: string;
  /** Upstream build revision. */
  repoid: string;
}
/** Cluster or member entry, including standalone-node responses. */
export interface ClusterStatus {
  /** Native status entry discriminator. */
  type: "cluster" | "node";
  /** Native resource identifier. */
  id: string;
  /** Cluster or node name. */
  name: string;
  /** Majority available; absent on node entries. */
  quorate?: boolean | undefined;
  /** Member online flag; absent on cluster entries. */
  online?: boolean | undefined;
  /** Whether this is the responding node. */
  local?: boolean | undefined;
  /** Member count including offline nodes. */
  nodes?: number | undefined;
  /** Corosync configuration version, not PVE release. */
  version?: number | undefined;
  /** Additional native fields, without fabricated defaults. */
  raw: Readonly<Record<string, unknown>>;
}
/** Native cluster resource. Optional utilization depends on type, permissions and node availability. */
export interface ClusterResource {
  /** Native resource identifier. */
  id: string;
  /** Native resource type; future types are retained. */
  type: string;
  /** Current native status. */
  status?: string | undefined;
  /** Resource name, if supplied. */
  name?: string | undefined;
  /** Current node, if supplied; migration can make this stale. */
  node?: string | undefined;
  /** Guest ID for QEMU/LXC. */
  vmid?: number | undefined;
  /** CPU utilization ratio, not percent. */
  cpu?: number | undefined;
  /** Used memory in bytes. */
  mem?: number | undefined;
  /** Available memory in bytes. */
  maxmem?: number | undefined;
  /** Uptime in seconds. */
  uptime?: number | undefined;
  /** Additional native fields are preserved as unknown. */
  raw: Readonly<Record<string, unknown>>;
}
