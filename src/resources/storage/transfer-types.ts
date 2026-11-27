import type { ReadOptions } from "../../shared/data.js";
/** Supported native content transfer kinds. Snippets cannot be uploaded through this endpoint. */
export type StorageTransferContent = "iso" | "vztmpl" | "import";
/** Native checksum verification, performed by the Proxmox node. */
export interface StorageChecksum {
  /** Expected hexadecimal file checksum. Prefer SHA-256 or stronger. */ checksum?:
    string | undefined;
  /** Native algorithm; required together with checksum. MD5/SHA1 provide no adversarial integrity guarantee. */ checksumAlgorithm?:
    "md5" | "sha1" | "sha224" | "sha256" | "sha384" | "sha512" | undefined;
}
/** Explicit node-side URL download. URLs are trusted application inputs and can reach the node's network. */
export interface StorageDownload extends StorageChecksum {
  /** Trusted HTTP(S) URL, without embedded credentials or fragment. */ url: string;
  /** Explicit destination filename; native normalization may apply. */ filename: string;
  /** Native destination content category. */ content: StorageTransferContent;
  /** Optional native decompression, distinct from HTTP content encoding. */ compression?:
    "gz" | "lzo" | "zst" | "bz2";
}
/** Explicit local-file upload; the SDK never executes or interprets file contents. */
export interface StorageUpload extends StorageChecksum {
  /** Required acknowledgement: native upload unconditionally replaces an existing destination filename. */
  overwrite: true;

  /** Trusted application-controlled local file path; never accept arbitrary tenant paths. */ path: string;
  /** Destination filename, independent from the host file path. */ filename: string;
  /** Native supported content category. */ content: StorageTransferContent;
  /** Maximum input bytes; default 16 GiB. This bounds total transfer, not a memory allocation. */ maxBytes?: number;
}
/** Appliance catalogue entry; the upstream response has no closed field schema. */
export interface StorageTemplate {
  /** Complete native catalogue metadata, without invented fields or defaults. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Local cancellation for transfers; use the returned task to monitor remote completion. */
export type StorageTransferOptions = ReadOptions;
