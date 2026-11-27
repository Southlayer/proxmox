import type { BackupRetention } from "../backups/types.js";
/** Native storage content categories; support also depends on the backend and PVE version. */
export type StorageContentType =
  "images" | "rootdir" | "iso" | "vztmpl" | "backup" | "snippets" | "import";
/** Shared cluster storage settings, distinct from node-local capacity. */
export interface StorageSettings {
  /** Native default backup retention for supported file/PBS backends; does not trigger pruning. */
  retention?: BackupRetention;
  /** Maximum protected backups per guest on supported backup backends. Native -1 means unlimited. */
  maxProtectedBackups?: number;

  /** Explicit native storage identity, not a filesystem path. */
  id: string;
  /** Allowed native content categories. */
  content?: readonly StorageContentType[];
  /** Restrict availability to these nodes; no discovery is performed. */
  nodes?: readonly string[];
  /** Disable storage use without deleting its content. */
  disable?: boolean;
}
/** File-backed storage configuration. Native operations may create directories and mount storage. */
export type FileStorageSettings =
  | {
      /** Directory backend. */ type: "dir";
      /** Trusted absolute host directory. */ path: string;
      /** Administratively declared shared storage, not replication. */ shared?: boolean;
    }
  | {
      /** NFS backend. */ type: "nfs";
      /** Trusted NFS server. */ server: string;
      /** Exported path. */ export: string;
      /** Optional local mount path. */ path?: string;
      /** Native mount options. */ options?: string;
    }
  | {
      /** SMB/CIFS backend. */ type: "cifs";
      /** Trusted SMB server. */ server: string;
      /** Share name. */ share: string;
      /** Optional local mount path. */ path?: string;
      /** Authentication user. */ username?: string;
      /** Sensitive password. */ password?: string;
      /** Authentication domain. */ domain?: string;
      /** Native SMB version. */ smbversion?: string;
    }
  | {
      /** CephFS backend. */ type: "cephfs";
      /** Optional local mount path. */ path?: string;
      /** Native monitor list. */ monhost?: string;
      /** Filesystem name. */ "fs-name"?: string;
      /** Ceph identity. */ username?: string;
      /** Sensitive keyring content. */ keyring?: string;
      /** Native FUSE mount selection. */ fuse?: boolean;
    };
/** Block storage configuration. Creation never makes SDK-owned formatting or SSH calls. */
export type BlockStorageSettings =
  | {
      /** Existing LVM volume group. */ type: "lvm";
      /** Volume group name. */ vgname: string;
      /** Optional native base volume. */ base?: string;
      /** Native shared declaration. */ shared?: boolean;
    }
  | {
      /** Existing LVM thin pool. */ type: "lvmthin";
      /** Volume group name. */ vgname: string;
      /** Thin pool name. */ thinpool: string;
    }
  | {
      /** Existing ZFS pool. */ type: "zfspool";
      /** Pool or dataset name. */ pool: string;
      /** Permit sparse allocation. */ sparse?: boolean;
      /** Native block size. */ blocksize?: string;
    }
  | {
      /** Ceph RBD backend. */ type: "rbd";
      /** Pool name; native default applies when omitted. */ pool?: string;
      /** Monitor list for external clusters. */ monhost?: string;
      /** Ceph identity. */ username?: string;
      /** Sensitive keyring content. */ keyring?: string;
      /** Kernel RBD selection. */ krbd?: boolean;
      /** RBD namespace. */ namespace?: string;
      /** Erasure-coded data pool. */ "data-pool"?: string;
    }
  | {
      /** Native iSCSI backend. */ type: "iscsi";
      /** Trusted portal. */ portal: string;
      /** Target IQN. */ target: string;
    };
/** PVE-managed PBS storage, not an independent PBS administration client. */
export interface PBSStorageSettings {
  /** Native PBS backend. */ type: "pbs";
  /** Trusted PBS host. */ server: string;
  /** Existing PBS datastore. */ datastore: string;
  /** Optional PBS namespace. */ namespace?: string;
  /** Authentication user or token identity. */ username?: string;
  /** Sensitive password or API token secret. */ password?: string;
  /** Trusted SHA-256 certificate fingerprint. */ fingerprint?: string;
  /** Sensitive encryption key or native autogen directive. */ "encryption-key"?: string;
  /** Optional master public key. */ "master-pubkey"?: string;
  /** PBS HTTPS port. */ port?: number;
}
/** Discriminated backend settings; unsupported native extensions remain available through raw API access. */
export type StorageConfiguration = StorageSettings &
  (FileStorageSettings | BlockStorageSettings | PBSStorageSettings);
/** Backend-specific patch shape: retains the required type discriminator and makes mutable fields optional.
 * Distributes over backend unions; native immutable fields remain subject to runtime validation.
 * @typeParam Settings - One or more supported storage backend configurations.
 */
export type PartialBackendSettings<Settings extends StorageConfiguration> =
  Settings extends StorageConfiguration
    ? Partial<Omit<Settings, "id" | "type">> & Pick<Settings, "type">
    : never;
/** Explicit update with backend discriminator for local validation; fixed native fields are rejected. */
export type StorageUpdate = PartialBackendSettings<StorageConfiguration>;
/** Native storage definition evidence. Raw configuration may contain sensitive settings. */
export interface StorageDefinitionInfo {
  /** Native storage identity. */ id: string;
  /** Native backend, including future unknown types. */ type: string;
  /** Optimistic concurrency digest, if supplied. */ digest?:
    string | undefined;
  /** Native configuration without fabricated defaults. Treat as sensitive. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Optional concurrency guard and explicit field removal for native mutations. */
export interface StorageWriteOptions {
  /** Local cancellation; does not roll back native effects. */ signal?: AbortSignal;
  /** Native configuration digest. */ digest?: string;
  /** Explicit native property names to remove on update. */ delete?: readonly string[];
}
