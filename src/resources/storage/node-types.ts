import type { ReadOptions } from "../../shared/data.js";
import type { StorageContentType } from "./types.js";
/** Node-local backend availability. Thin allocation is not guaranteed physical free capacity. */
export interface StorageStatus {
  /** Storage identity from the handle or native listing. */ id: string;
  /** Native backend type, including future types. */ type: string;
  /** Native content categories, without filtering unknown future values. */ content: readonly string[];
  /** Native enabled state, absent when unreported. */ enabled?:
    boolean | undefined;
  /** Native accessibility, not an integrity guarantee. */ active?:
    boolean | undefined;
  /** Administrative shared flag, not proof of replication. */ shared?:
    boolean | undefined;
  /** Native total capacity in bytes. */ totalBytes?: number | undefined;
  /** Native used capacity in bytes. */ usedBytes?: number | undefined;
  /** Native available capacity in bytes; backend semantics vary. */ availableBytes?:
    number | undefined;
  /** Complete native evidence. */ raw: Readonly<Record<string, unknown>>;
}
/** Native storage discovery filters; no synthetic pagination or background discovery. */
export interface NodeStorageListOptions extends ReadOptions {
  /** Restrict to one storage ID. */ storage?: string;
  /** Required content categories. */ content?: readonly StorageContentType[];
  /** Include only enabled definitions. */ enabled?: boolean;
  /** Restrict to content shared with this other node. */ target?: string;
  /** Include native format metadata. */ format?: boolean;
}
/** Storage content evidence; discovery does not verify recoverability or backup integrity. */
export interface StorageVolumeInfo {
  /** Fully qualified native storage volume ID. */ volumeId: string;
  /** Native image/archive format. */ format: string;
  /** Owning guest, when known. */ vmid?: number | undefined;
  /** Native guest volume classification, when supplied. */ guestVolumeType?:
    string | undefined;
  /** Exact native bytes, absent when only approximate size is available. */ sizeBytes?:
    number | undefined;
  /** Backend-specific approximate bytes; not interchangeable with exact size. */ approximateSizeBytes?:
    number | undefined;
  /** Native used bytes; many backends do not supply useful allocation values. */ usedBytes?:
    number | undefined;
  /** Seconds since Unix epoch. */ createdAt?: number | undefined;
  /** Native notes; list endpoints may return only the first line. */ notes?:
    string | undefined;
  /** Native protection flag; backup support depends on backend. */ protected?:
    boolean | undefined;
  /** Complete evidence including native PBS encryption and verification metadata. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Verified content filters; the endpoint returns a whole bounded HTTP response. */
export interface StorageContentOptions extends ReadOptions {
  /** One native content category. */ content?: StorageContentType;
  /** Optional owner VMID. */ vmid?: number;
}
/** Explicit image allocation, not attachment to a VM. */
export interface VolumeAllocation {
  /** Backend-specific image filename, without paths. */ filename: string;
  /** Existing owning guest ID. */ vmid: number;
  /** Native integer KiB or integer M/G binary suffix. */ size: string;
  /** Native image format. */ format?: "raw" | "qcow2" | "vmdk" | "subvol";
}
/** Full volume attributes, read separately from content discovery. */
export interface VolumeAttributes {
  /** Native backing path; never read locally by the SDK. */ path: string;
  /** Native exact size in bytes. */ sizeBytes: number;
  /** Native allocated bytes. */ usedBytes: number;
  /** Native image format. */ format: string;
  /** Full notes when supported. */ notes?: string | undefined;
  /** Backup protection, if supported. */ protected?: boolean | undefined;
  /** Complete native metadata. */ raw: Readonly<Record<string, unknown>>;
}
/** Explicit metadata changes, with no automatic pruning or deletion. */
export interface VolumeAttributeUpdate {
  /** Replacement notes. */ notes?: string;
  /** Explicit protection state; false removes protection. */ protected?: boolean;
}
/** Explicit volume destruction, never inferred from unused/orphaned state. */
export interface VolumeDeleteOptions extends ReadOptions {
  /** Required confirmation of irreversible content deletion. */ destroy: true;
  /** Native synchronous wait in seconds, 1–30; omission returns a task. */ delay?: number;
}
