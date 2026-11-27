import type { ReadOptions } from "../../shared/data.js";
/** One native OSD leaf, discovered from the CRUSH tree; not a resource object per entry. */
export interface CephOSDInfo {
  /** Native numeric OSD identity. */ id: number;
  /** Native OSD name. */ name: string;
  /** Native host bucket association, if available. */ host?:
    string | undefined;
  /** Native up/down or future status string. */ status?: string | undefined;
  /** Native OSD in/out evidence. */ in?: boolean | undefined;
  /** Native CRUSH weight. */ crushWeight?: number | undefined;
  /** Native OSD reweight; no unverified mutation API is invented. */ reweight?:
    number | undefined;
  /** Native device class. */ deviceClass?: string | undefined;
  /** Native BlueStore data device node, when available. */ device?:
    string | undefined;
  /** Native block.db device node, when available. */ dbDevice?:
    string | undefined;
  /** Native block.wal device node, when available. */ walDevice?:
    string | undefined;
  /** Source-reported total bytes. */ totalBytes?: number | undefined;
  /** Source-reported used bytes. */ usedBytes?: number | undefined;
  /** Native utilization percentage; not calculated by the SDK. */ percentUsed?:
    number | undefined;
  /** Native commit latency, milliseconds. */ commitLatencyMs?:
    number | undefined;
  /** Native apply latency, milliseconds. */ applyLatencyMs?:
    number | undefined;
  /** Native PG count. */ placementGroups?: number | undefined;
  /** Complete native OSD leaf. */ raw: Readonly<Record<string, unknown>>;
}
/** Native CRUSH bucket/OSD topology fields, validated without duplicating the entire remote tree. */
export interface CephTopologyNode {
  /** Native bucket ID (negative) or OSD ID (nonnegative), absent on the synthetic root. */ readonly id?:
    number | undefined;
  /** Native bucket/OSD name, absent on the synthetic root. */ readonly name?:
    string | undefined;
  /** Native topology type such as root, host or osd. */ readonly type?:
    string | undefined;
  /** Native leaf flag; wire booleans and numeric 0/1 are preserved. */ readonly leaf?:
    boolean | 0 | 1 | undefined;
  /** Validated child topology entries; no children are invented for leaves. */ readonly children?:
    readonly CephTopologyNode[] | undefined;
  /** Future native properties remain available without pretending to know their shape. */ readonly [
    field: string
  ]: unknown;
}
/** Native topology and flat typed OSD evidence from one request, with no automatic cache. */
export interface CephOSDTree {
  /** Native CRUSH root/buckets/children, retained without a speculative map parser. */ root: Readonly<
    Record<string, unknown>
  >;
  /** Typed OSD leaves collected with bounded iterative traversal. */ osds: readonly CephOSDInfo[];
  /** Native comma-separated set flags when reported; absent is not rewritten into an empty state. */ flags?:
    string | undefined;
  /** Complete native topology response. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Explicit BlueStore creation; native ceph-volume may erase/initialize devices. */
export interface CephOSDConfiguration {
  /** Required acknowledgement of destructive physical-device initialization. */ destroy: true;
  /** Trusted remote /dev path for the data device. */ device: string;
  /** Optional separate remote DB device. */ dbDevice?: string;
  /** Explicit DB allocation in binary GiB, at least 1; requires dbDevice. */ dbSizeGiB?: number;
  /** Optional separate remote WAL device. */ walDevice?: string;
  /** Explicit WAL allocation in binary GiB, at least 0.5; requires walDevice. */ walSizeGiB?: number;
  /** Native dm-crypt encryption selection. */ encrypted?: boolean;
  /** Optional CRUSH device class for creation. */ deviceClass?: string;
  /** Native OSD count per device; mutually exclusive with DB/WAL devices. */ osdsPerDevice?: number;
}
/** Destructive OSD removal, separate from marking out or stopping its daemon. */
export interface CephOSDDeleteOptions extends ReadOptions {
  /** Acknowledge irreversible OSD removal and possible data loss. */ destroy: true;
  /** Explicitly allow native LV/device cleanup; default false preserves underlying LVs for inspection. */ cleanup?: boolean;
}
/** One native OSD backing device. Paths always refer to the remote node. */
export interface CephOSDDevice {
  /** Native block/db/wal role. */ role: string;
  /** Remote device node. */ path: string;
  /** Native underlying physical device list, retained as reported. */ physicalDevices: string;
  /** Source-reported bytes. */ sizeBytes: number;
  /** Native discard capability. */ supportsDiscard: boolean;
  /** Native device type such as hdd/ssd. */ type: string;
  /** Complete device evidence. */ raw: Readonly<Record<string, unknown>>;
}
/** Native metadata endpoint, distinct from cluster tree capacity. */
export interface CephOSDMetadata {
  /** Native OSD identity. */ id: number;
  /** Native metadata host association. */ host: string;
  /** Daemon proportional memory size, bytes; native zero can indicate stopped daemon. */ memoryBytes: number;
  /** Native daemon encryption evidence. */ encrypted: boolean;
  /** Verified native backing devices. */ devices: readonly CephOSDDevice[];
  /** Complete native osd/devices response, including addresses/version/data directory. */ raw: Readonly<
    Record<string, unknown>
  >;
}

/** Verified native LVM backing-volume metadata; size is bytes, not a parsed shell value. */
export interface CephOSDLVInfo {
  /** Native LV name. */ name: string;
  /** Remote LV path. */ path: string;
  /** Native LV UUID. */ uuid: string;
  /** Native volume-group name. */ volumeGroup: string;
  /** Native exact LV size in bytes. */ sizeBytes: number;
  /** Native creation timestamp text, not reinterpreted as local timezone. */ createdAt: string;
  /** Complete native response. */ raw: Readonly<Record<string, unknown>>;
}
