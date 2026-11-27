/** Public @southlayer/proxmox/cloud-init package entry point.
 * @module @southlayer/proxmox/cloud-init
 */
export { CloudInit } from "./resource.js";
export { CloudInitBuilder } from "./builder.js";
export { CloudInitDeploymentError } from "./snippets.js";
export type {
  SnippetProvider,
  SnippetWriteRequest,
  SnippetKind,
} from "./snippets.js";
export type { ScriptOptions, CloudInitFileOptions } from "./scripts.js";
export type { CloudConfigDocument, CloudConfigValue } from "./data.js";
export type { CloudInitPendingChange } from "./resource.js";
export type {
  CloudInitConfiguration,
  NativeCloudInitConfig,
  CloudInitNetwork,
  IPv4Config,
  IPv6Config,
  SnippetReferences,
  CloudInitConfigureOptions,
  CloudInitReadConfiguration,
} from "./types.js";
