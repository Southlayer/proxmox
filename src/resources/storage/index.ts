/** Public @southlayer/proxmox/storage package entry point.
 * @module @southlayer/proxmox/storage
 */
export { StorageDefinitions, StorageDefinition } from "./definitions.js";
export type {
  StorageContentType,
  StorageSettings,
  FileStorageSettings,
  BlockStorageSettings,
  PBSStorageSettings,
  StorageConfiguration,
  StorageUpdate,
  StorageDefinitionInfo,
  StorageWriteOptions,
} from "./types.js";

export { NodeStorages, Storage } from "./storage.js";
export { StorageContent } from "./content.js";
export { StorageVolume } from "./volume.js";
export type {
  StorageStatus,
  NodeStorageListOptions,
  StorageVolumeInfo,
  StorageContentOptions,
  VolumeAllocation,
  VolumeAttributes,
  VolumeAttributeUpdate,
  VolumeDeleteOptions,
} from "./node-types.js";

export type {
  StorageTransferContent,
  StorageChecksum,
  StorageDownload,
  StorageUpload,
  StorageTemplate,
  StorageTransferOptions,
} from "./transfer-types.js";
export type { PartialBackendSettings } from "./types.js";

export { ImageCatalog, TemplateCatalog } from "./catalog.js";
export type {
  ImageCatalogOptions,
  ImageDescriptor,
  TemplateDescriptor,
} from "./catalog.js";
