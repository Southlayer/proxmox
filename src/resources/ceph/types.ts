/** Source-reported Ceph capacity in bytes, without guarantees about usable replicated capacity. */
export interface CephCapacity {
  /** Native bytes_total. */ totalBytes?: number | undefined;
  /** Native bytes_used. */ usedBytes?: number | undefined;
  /** Native bytes_avail, absent if not reported. */ availableBytes?:
    number | undefined;
}
/** Native OSD map counts, not an independent safety or replication assessment. */
export interface CephOSDCounts {
  /** Configured OSD count. */ total?: number | undefined;
  /** Up OSD count. */ up?: number | undefined;
  /** In OSD count. */ in?: number | undefined;
}
/** Native health check evidence; unknown future properties remain in raw. */
export interface CephHealthCheck {
  /** Native severity such as HEALTH_WARN. */ severity?: string | undefined;
  /** Native summary, potentially operationally sensitive. */ message?:
    string | undefined;
  /** Complete native check detail. */ raw: Readonly<Record<string, unknown>>;
}
/** Current Ceph metrics. Rates are native instantaneous observations, never SDK-calculated history. */
export interface CephMetrics {
  /** Native read operations per second. */ readOperationsPerSecond?:
    number | undefined;
  /** Native write operations per second. */ writeOperationsPerSecond?:
    number | undefined;
  /** Native read bytes per second. */ readBytesPerSecond?: number | undefined;
  /** Native write bytes per second. */ writeBytesPerSecond?:
    number | undefined;
  /** Native recovery bytes per second. */ recoveryBytesPerSecond?:
    number | undefined;
  /** Native recovery objects per second. */ recoveryObjectsPerSecond?:
    number | undefined;
  /** Native degraded object count. */ degradedObjects?: number | undefined;
  /** Native misplaced object count. */ misplacedObjects?: number | undefined;
  /** Native unfound object count. */ unfoundObjects?: number | undefined;
}
/** Native placement-group state counts; no aggregate recovery percentage is invented. */
export interface CephPlacementGroups {
  /** Native total PG count. */ count?: number | undefined;
  /** Native pool count. */ pools?: number | undefined;
  /** Native named PG states and their counts. */ states?:
    readonly CephPGState[] | undefined;
  /** Complete native PG map, including future counters. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** One native PG state combination, such as active+clean. */
export interface CephPGState {
  /** Native state name; combined states remain combined. */ state: string;
  /** Source-reported PG count. */ count: number;
  /** Complete native state entry. */ raw: Readonly<Record<string, unknown>>;
}
/** Cluster-wide status returned through a particular requesting node. */
export interface CephStatus {
  /** Requesting node, distinct from the distributed Ceph identity. */ node: string;
  /** Cluster FSID, absent if native data omits it. */ fsid?:
    string | undefined;
  /** Native HEALTH_OK/HEALTH_WARN/HEALTH_ERR or future status. Missing never becomes HEALTH_OK. */ health?:
    string | undefined;
  /** Native health checks keyed by their identifiers. */ checks?:
    Readonly<Record<string, CephHealthCheck>> | undefined;
  /** Native monitor quorum names, when available. */ quorum?:
    readonly string[] | undefined;
  /** Native active MGR name, not a local daemon availability guarantee. */ activeManager?:
    string | undefined;
  /** Source-reported cluster capacity. */ capacity?: CephCapacity | undefined;
  /** Native OSD counts. */ osds?: CephOSDCounts | undefined;
  /** Placement-group and pool observations. */ placementGroups?:
    CephPlacementGroups | undefined;
  /** Native rates and recovery counters, absent when unreported. */ metrics?:
    CephMetrics | undefined;
  /** Complete native evidence, including manager/monitor maps and restart annotations. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Native release availability on the requesting node; discovery does not install packages. */
export interface CephRelease {
  /** Native release code name. */ release: string;
  /** Native major release version. */ version: string;
  /** Whether packages are installable on this node/platform. */ available: boolean;
  /** Native default release selection. */ isDefault: boolean;
  /** Native production support flag. */ unsupported: boolean;
  /** Complete native release metadata. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Explicit initial configuration. Native existing-global behavior can ignore options; never asserts reconfiguration. */
export interface CephInitialization {
  /** Trusted public Ceph network CIDR. */ publicNetwork?: string;
  /** Optional separate cluster network, requires publicNetwork. */ clusterNetwork?: string;
  /** Explicit default replication size, 1–7. */ size?: number;
  /** Explicit minimum default replication size, 1–7; set together with size. */ minSize?: number;
}
/** Heuristic native safety evidence, not a reservation or quorum/data-safety guarantee. */
export interface CephSafety {
  /** Native reported safety. False is never inferred as true. */ safe: boolean;
  /** Native explanation when supplied; treat as operationally sensitive. */ status?:
    string | undefined;
  /** Complete native evidence. */ raw: Readonly<Record<string, unknown>>;
}
