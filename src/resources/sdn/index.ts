/** Public @southlayer/proxmox/sdn package entry point.
 * @module @southlayer/proxmox/sdn
 */
export { SDN } from "./sdn.js";
export type {
  SDNApplyEvidence,
  SDNApplyVerificationOptions,
  SDNNodeApplyEvidence,
  SDNZoneObservation,
} from "./apply-evidence.js";
export { SDNLock } from "./locking.js";
export type { SDNMutationOptions, SDNApplyOptions } from "./locking.js";
export type { SDNPending } from "./sdn.js";
export { SDNZones, SDNZone } from "./zones.js";
export type {
  ZoneCommon,
  ZoneConfiguration,
  ZoneUpdate,
  SDNStaticRoute,
} from "./zone-types.js";
export { SDNControllers, SDNController } from "./controllers.js";
export type {
  ControllerConfiguration,
  ControllerSettings,
} from "./controllers.js";
export { SDNVNets, SDNVNet } from "./vnets.js";
export type { VNetConfiguration } from "./vnets.js";
export { SDNSubnets, SDNSubnet } from "./subnets.js";
export type { SubnetConfiguration, DHCPRange } from "./subnets.js";
export { SDNIPAMs, SDNIPAM, SDNAddresses } from "./ipam.js";
export type {
  IPAMConfiguration,
  IPAMSettings,
  IPAMAllocation,
} from "./ipam.js";
export type { SDNRecord, SDNReadOptions, SDNWriteOptions } from "./requests.js";
export type { SDNLockReference } from "./locking.js";

export {
  SDNFabrics,
  SDNFabric,
  SDNFabricNodes,
  SDNFabricNode,
} from "./fabrics.js";
export type {
  FabricConfig,
  FabricNodeConfig,
  FabricProtocol,
  FabricWriteOptions,
} from "./fabric-types.js";

export { SDNRouting, prefixPolicyEntry } from "./routing.js";
export type {
  RoutingWriteOptions,
  RoutingReadOptions,
  PrefixPolicyEntry,
  RoutePolicyEntry,
} from "./routing.js";

export { PrefixListEntries } from "./prefix-entries.js";
export type { PrefixEntryUpdate } from "./prefix-entries.js";

export type {
  ISISControllerSettings,
  ISISControllerConfiguration,
} from "./controllers.js";
