/** LXC provisioning and lifecycle API. @module @southlayer/proxmox/lxc */
export { LXC, ClusterLXC } from "./collection.js";
export type { LXCCreateOptions } from "./collection.js";
export { Container } from "./container.js";
export type {
  LXCCloneOptions,
  LXCMigrateOptions,
  LXCWriteOptions,
} from "./container.js";
export { LXCConfigBuilder } from "./configuration.js";
export type { LXCConfig } from "./configuration.js";
export { memory } from "../qemu/units.js";

export { serializeLXCNetwork, serializeLXCVolume } from "./devices.js";
export type { LXCNetwork, LXCVolume } from "./devices.js";
export { LXCSnapshots } from "./snapshots.js";
export type { LXCSnapshotInfo } from "./snapshots.js";
export { LXCConfigurationResource } from "./config-resource.js";
export type { LXCConfiguration, LXCPendingChange } from "./config-resource.js";
