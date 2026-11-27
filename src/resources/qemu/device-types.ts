import type { StorageSize } from "./units.js";

/** Supported disk buses and their index limits are validated by the serializer. */
export type DiskBus = "scsi" | "sata" | "ide" | "virtio";
/** Disk identity accepted by typed attached disk handles. */
export type DiskId = `${DiskBus}${number}`;
/** Explicit allocation or existing volume; allocation never reuses an arbitrary host path. */
export type DiskSource =
  | {
      /** Destination Proxmox storage ID. */
      storage: string;
      /** New allocation size; Proxmox allocation uses GiB. */
      size: StorageSize;
      /** Cannot combine allocation and an existing volume. */
      volume?: never;
    }
  | {
      /** Existing Proxmox volume reference, or none for an empty optical drive. */
      volume: string;
      /** Cannot combine allocation and an existing volume. */
      storage?: never;
      /** Existing-volume sizes are informational upstream; use resize for growth. */
      size?: never;
    };
/** Deliberately narrow disk properties, serialized once for builders and resource operations. */
export interface DiskProperties {
  /** Forward guest discard/TRIM; false serializes ignore. */
  discard?: boolean;
  /** Dedicated I/O thread; supported on VirtIO/SCSI buses only. */
  iothread?: boolean;
  /** Include in backups; explicit false is preserved. */
  backup?: boolean;
  /** Cache mode; unsafe can lose data and is never chosen implicitly. */
  cache?: "none" | "writethrough" | "writeback" | "unsafe" | "directsync";
  /** Storage-dependent image format for allocation. */
  format?: "raw" | "qcow2" | "vmdk";
  /** Optical or hard disk media. */
  media?: "disk" | "cdrom";
}
/** Typed alternative to native disk compound strings. */
export type DiskDefinition = DiskSource & DiskProperties;
/** A disk slot and configuration, defensively serialized on assignment. */
export interface DiskEntry {
  /** Validated bus/index identifier. */
  id: DiskId;
  /** Allocation or existing volume properties. */
  config: DiskDefinition;
}
/** Verified network models from QemuServer/Network.pm. */
export type NetworkModel =
  | "virtio"
  | "e1000"
  | "e1000e"
  | "e1000-82540em"
  | "e1000-82544gc"
  | "e1000-82545em"
  | "i82551"
  | "i82557b"
  | "i82559er"
  | "ne2k_isa"
  | "ne2k_pci"
  | "pcnet"
  | "rtl8139"
  | "vmxnet3";
/** Typed complete NIC configuration. Updating replaces the compound field rather than merging remote state. */
export interface NetworkInterfaceConfig {
  /** Guest NIC model. */
  model: NetworkModel;
  /** Host bridge/VNet; omission uses native user-mode networking. */
  bridge?: string;
  /** Unique MAC address; omission requests upstream generation. */
  mac?: string;
  /** VLAN ID, 1–4094. */
  tag?: number;
  /** Per-interface firewall flag; does not enable the cluster firewall. */
  firewall?: boolean;
  /** Rate in megabytes per second (native schema wording), not megabits. */
  rate?: number;
  /** VirtIO-only MTU, 1–65520; 1 uses bridge MTU. */
  mtu?: number;
  /** Packet queues, 0–64. */
  queues?: number;
  /** Virtually disconnect the interface. */
  linkDown?: boolean;
}
/** Slot and configuration for fluent NIC assignment. */
export interface NetworkEntry {
  /** Zero-based index, 0–31. */
  index: number;
  /** Complete typed NIC configuration. */
  config: NetworkInterfaceConfig;
}
