/** Node discovery entry. ACLs may omit utilization fields even when a node is listed. */
export interface NodeInfo {
  /** Cluster node name. */
  node: string;
  /** Native availability state. */
  status: string;
  /** CPU utilization ratio. */
  cpu?: number | undefined;
  /** Available logical CPUs. */
  maxcpu?: number | undefined;
  /** Used memory in bytes. */
  mem?: number | undefined;
  /** Total memory in bytes. */
  maxmem?: number | undefined;
  /** Uptime in seconds; may be absent for offline nodes. */
  uptime?: number | undefined;
  /** Additional native fields, including optional certificate fingerprint. */
  raw: Readonly<Record<string, unknown>>;
}
/** Native CPU hardware metadata from node status. */
export interface CpuInfo {
  /** Physical cores. */
  cores: number;
  /** Logical threads. */
  cpus: number;
  /** CPU model text. */
  model: string;
  /** CPU sockets. */
  sockets: number;
}
/** Host memory information in bytes. */
export interface NodeMemory {
  /** Free memory. */
  free: number;
  /** Total memory. */
  total: number;
  /** Used memory. */
  used: number;
  /** Memory available to applications. */
  available: number;
}
/** Node status with native units; additional data remains accessible through raw. */
export interface NodeStatus {
  /** Host uptime in seconds, including suspend time. */
  uptime: number;
  /** Summed idle time across cores, in seconds. */
  idle: number;
  /** CPU utilization ratio; not a percent. */
  cpu: number;
  /** Physical CPU information. */
  cpuinfo: CpuInfo;
  /** Host memory, in bytes. */
  memory: NodeMemory;
  /** Native kernel, boot, rootfs, load, swap and other fields without invented defaults. */
  raw: Readonly<Record<string, unknown>>;
}
