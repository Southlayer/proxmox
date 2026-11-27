import type { NativeOptions } from "./requests.js";
import type { Parameters } from "../../core/transport.js";

/** Documented scalar QEMU parameters; dynamic compound fields are serialized strings. */
export interface VMConfig {
  /** DNS-style guest name. */
  name?: string;
  /** Human-readable notes; may contain sensitive application data. */
  description?: string;
  /** Cores per socket, at least one. */
  cores?: number;
  /** CPU sockets, at least one. */
  sockets?: number;
  /** Native CPU model/property string, such as host. */
  cpu?: string;
  /** RAM in MiB. */
  memory?: number;
  /** Minimum balloon target in MiB; zero disables ballooning. */
  balloon?: number;
  /** Enables NUMA emulation. */
  numa?: boolean;
  /** Firmware implementation. */
  bios?: "seabios" | "ovmf";
  /** Native machine model/property string; compatibility is node-dependent. */
  machine?: string;
  /** Native boot property string, e.g. order=scsi0;net0. */
  boot?: string;
  /** Native guest-agent property string. Does not install an agent in the guest. */
  agent?: string;
  /** Semicolon-separated tags. */
  tags?: string;
  /** Native startup order/up/down property string. */
  startup?: string;
  /** Start at node boot. */
  onboot?: boolean;
  /** SCSI controller model. */
  scsihw?:
    | "lsi"
    | "lsi53c810"
    | "virtio-scsi-pci"
    | "virtio-scsi-single"
    | "megasas"
    | "pvscsi";
  /** Native disk property string. */
  [disk: `scsi${number}`]: string;
  /** Native SATA disk property string. */
  [disk: `sata${number}`]: string;
  /** Native IDE disk property string. */
  [disk: `ide${number}`]: string;
  /** Native VirtIO disk property string. */
  [disk: `virtio${number}`]: string;
  /** Native NIC property string. */
  [nic: `net${number}`]: string;
  /** Explicit native scalar escape hatch; collisions with typed fields are rejected. */
  native?: Parameters;
}
/** Native configuration response; unknown fields remain available without unsafe assertions. */
export interface VMConfiguration {
  /** CPU model/property string; no model is assumed when absent. */
  cpu?: string | undefined;
  /** Cores per socket, when explicitly configured. */
  cores?: number | undefined;
  /** Socket count, when explicitly configured. */
  sockets?: number | undefined;
  /** Balloon minimum in MiB; zero disables ballooning. */
  balloon?: number | undefined;
  /** Native BIOS value, including future firmware names. */
  bios?: string | undefined;
  /** Native machine model/property string. */
  machine?: string | undefined;
  /** Lossless native boot order/property string. */
  boot?: string | undefined;
  /** NUMA flag, without an invented default. */
  numa?: boolean | undefined;
  /** Lossless guest-agent configuration; legacy flags normalize to text 0/1. */
  agent?: string | undefined;
  /** Native tag list. */
  tags?: string | undefined;
  /** Native startup property string, in seconds. */
  startup?: string | undefined;
  /** Present disk slots, including unused and firmware disks. */
  disks: Readonly<Record<string, NativeDeviceConfiguration>>;
  /** Present netN fields; property values retain native string representations. */
  interfaces: Readonly<Record<string, NativeDeviceConfiguration>>;
  /** SHA1 configuration digest, when supplied by the server. */
  digest?: string | undefined;
  /** Guest name, when configured. */
  name?: string | undefined;
  /** RAM in MiB, when configured. */
  memory?: number | undefined;
  /** All native fields, including sensitive descriptions; not automatically logged. */
  raw: Readonly<Record<string, unknown>>;
}
/** Lossless device compound with conservative atom decoding for supported native formats. */
export interface NativeDeviceConfiguration {
  /** Bare default-key value (usually a volume/model), absent for aliased or unknown quoting. */
  value?: string | undefined;
  /** Named native atoms; unknown names are preserved, never assigned inferred defaults. */
  properties: Readonly<Record<string, string>>;
  /** Exact native property string, authoritative for unfamiliar formats. */
  raw: string;
}
/** Node-scoped VM status/discovery fields; optional utilization depends on request/state. */
export interface VMStatus {
  /** VM identifier. */
  vmid: number;
  /** Native status; unknown future values are retained. */
  status: string;
  /** Guest name. */
  name?: string | undefined;
  /** Native template flag. */
  template?: boolean | undefined;
  /** CPU utilization ratio. */
  cpu?: number | undefined;
  /** Used memory in bytes. */
  mem?: number | undefined;
  /** Maximum memory in bytes. */
  maxmem?: number | undefined;
  /** Uptime in seconds. */
  uptime?: number | undefined;
  /** Additional native fields, without unverified normalization. */
  raw: Readonly<Record<string, unknown>>;
}
/** Both active and pending values returned by the native pending endpoint. */
export interface PendingChange {
  /** Configuration field name. */
  key: string;
  /** Current native value, whose runtime representation may be numeric or textual. */
  value?: unknown;
  /** Proposed native value; absence differs from zero/false. */
  pending?: unknown;
  /** Native deletion flag: zero, requested (1), or forced (2). */
  delete?: number | undefined;
}
/** Config writes may finish synchronously (null), otherwise return the existing task handle. */
export interface ConfigUpdateOptions extends NativeOptions {
  /** Expected SHA1 config digest; rejects concurrent changes remotely. */
  digest?: string;
}
/** Clone options use native names and units. */
export interface CloneOptions extends NativeOptions {
  /** Destination VMID; not atomically reserved by discovery. */
  newid: number;
  /** New DNS-style VM name. */
  name?: string;
  /** New notes. */
  description?: string;
  /** Explicit full clone; templates otherwise use native linked-clone semantics. */
  full?: boolean;
  /** Target storage for a full clone. */
  storage?: string;
  /** Target node; requires shared source storage. */
  target?: string;
  /** Resource pool for the new VM. */
  pool?: string;
  /** Clone from this snapshot. */
  snapname?: string;
  /** Target image format, storage-dependent. */
  format?: "raw" | "qcow2" | "vmdk";
  /** I/O bandwidth limit in KiB/s; zero preserves the native unlimited interpretation. */
  bwlimit?: number;
}
/** Explicit cluster migration; saved source handles remain unchanged after completion. */
export interface MigrationOptions extends NativeOptions {
  /** Destination cluster node. */
  target: string;
  /** Allow live migration of running guests. */
  online?: boolean;
  /** Include local disks in live migration. */
  "with-local-disks"?: boolean;
  /** Native target storage or storage mapping string. */
  targetstorage?: string;
  /** Bandwidth limit in KiB/s. */
  bwlimit?: number;
}
/** Graceful shutdown settings; forceStop is never enabled implicitly. */
export interface ShutdownOptions extends NativeOptions {
  /** Remote shutdown timeout in seconds, distinct from local HTTP timeout. */
  timeout?: number;
  /** Force power off after graceful shutdown fails; may cause data loss. */
  forceStop?: boolean;
}
/** Remote command timeout, distinct from local request/monitor cancellation. */
export interface PowerOptions extends NativeOptions {
  /** Remote timeout in seconds, including zero where supported. */
  timeout?: number;
}
/** Suspend to RAM by default; hibernation consumes storage when explicitly requested. */
export interface SuspendOptions extends NativeOptions {
  /** Suspend to disk rather than RAM. */
  todisk?: boolean;
  /** Storage for hibernation state; requires todisk. */
  statestorage?: string;
}
/** Explicit destructive VM deletion settings. */
export interface DeleteVMOptions extends NativeOptions {
  /** Also remove VMID references from backup, replication and HA configuration. */
  purge?: boolean;
  /** Also destroy unreferenced disks bearing this VMID; default false. */
  "destroy-unreferenced-disks"?: boolean;
}
/** Create-only placement and cancellation settings. */
export interface CreateVMOptions extends NativeOptions {
  /** Add the VM to an existing resource pool; never creates the pool. */
  pool?: string;
  /** Default storage for allocations. */
  storage?: string;
}
