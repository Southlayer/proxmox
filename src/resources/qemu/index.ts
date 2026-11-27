/** Public @southlayer/proxmox/qemu package entry point.
 * @module @southlayer/proxmox/qemu
 */
export { Qemu, ClusterQemu } from "./collection.js";
export {
  qemuCloneProgress,
  qemuDiskMoveProgress,
  qemuDiskImportProgress,
  qemuMigrationProgress,
} from "./progress.js";
export { VMConfigBuilder, cpu } from "./builder.js";
export { VMDisks, VMDisk } from "./disks.js";
export type {
  ManagedDiskId,
  ResizeDiskOptions,
  MoveDiskOptions,
  ImportDiskOptions,
  RemoveDiskOptions,
} from "./disks.js";
export { VMInterfaces, VMNetworkInterface } from "./interfaces.js";
export { VMSnapshots, VMSnapshot } from "./snapshots.js";
export type {
  VMSnapshotInfo,
  SnapshotCreateOptions,
  SnapshotRollbackOptions,
  SnapshotDeleteOptions,
} from "./snapshots.js";
export type { CPUConfig, StartupConfig, GuestAgentConfig } from "./builder.js";
export { memory, storageBytes } from "./units.js";
export type { StorageSize } from "./units.js";
export { disk, nic } from "./devices.js";
export type {
  DiskId,
  DiskBus,
  DiskDefinition,
  DiskProperties,
  DiskSource,
  DiskEntry,
  NetworkModel,
  NetworkInterfaceConfig,
  NetworkEntry,
} from "./device-types.js";
export { VirtualMachine } from "./virtual-machine.js";
export { VMConfigurationResource } from "./configuration.js";
export type {
  VMConfig,
  VMConfiguration,
  NativeDeviceConfiguration,
  VMStatus,
  PendingChange,
  ConfigUpdateOptions,
  CloneOptions,
  MigrationOptions,
  DeleteVMOptions,
  CreateVMOptions,
  PowerOptions,
  ShutdownOptions,
  SuspendOptions,
} from "./types.js";

export type { RestoreVMConfiguration } from "./restore.js";
export type { NativeOptions } from "./requests.js";
export type { QemuProgressEvidence } from "./progress.js";
