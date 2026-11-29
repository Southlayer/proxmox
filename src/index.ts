/** Public @southlayer/proxmox package entry point.
 * @module @southlayer/proxmox
 */
export { packageName } from "./package-info.js";
export * from "./resources/guest-agent/index.js";
export * from "./resources/cloud-init/index.js";
export type { TaskMonitoringOptions } from "./tasks/monitor-types.js";
export * from "./resources/qemu/index.js";
export { ProxmoxClient, RawApi } from "./core/client.js";
export type { ClientOptions, RawOptions } from "./core/client.js";
export { HttpsTransport } from "./core/transport.js";
export type {
  Transport,
  TransportOptions,
  TlsOptions,
  RequestOptions,
  Parameters,
  Method,
} from "./core/transport.js";
export { auth } from "./auth/index.js";
export type {
  Authentication,
  TokenCredentials,
  PasswordCredentials,
  TicketCredentials,
} from "./auth/index.js";
export {
  ProxmoxError,
  ProxmoxValidationError,
  ProxmoxAuthenticationError,
  ProxmoxPermissionError,
  ProxmoxApiError,
  ProxmoxResponseError,
  ProxmoxConnectionError,
  ProxmoxTimeoutError,
  ProxmoxCancellationError,
  ProxmoxClosedError,
  ProxmoxCapacityError,
  ProxmoxUnsupportedError,
} from "./errors.js";
export type {
  ErrorCode,
  ValidationField,
  ValidationReason,
  ApiValidationField,
} from "./errors.js";
export type { ApiPath } from "./core/request.js";
export { Cluster } from "./resources/cluster/index.js";
export type {
  ResourceOptions,
  ClusterResource,
  ClusterStatus,
  ProxmoxVersion,
} from "./resources/cluster/index.js";
export type { ReadOptions } from "./shared/data.js";
export { ProxmoxTask, Tasks, NodeTasks, parseUPID } from "./tasks/index.js";
export {
  parseTaskProgress,
  ProxmoxTaskFailureError,
  ProxmoxTaskUnknownError,
  ProxmoxTaskObserverOverflowError,
} from "./tasks/index.js";
export type {
  TaskProgress,
  TaskTransferProgress,
  TaskProgressContext,
  TaskProgressParser,
  TaskWatchOptions,
  TaskWaitOptions,
  TaskProgressOptions,
  TaskEvent,
} from "./tasks/index.js";
export type {
  UpidInfo,
  TaskReference,
  TaskState,
  TaskStatus,
  TaskEntry,
  TaskLogLine,
  TaskLogPage,
  TaskLogOptions,
  TaskListOptions,
} from "./tasks/index.js";
export { Node, Nodes } from "./resources/nodes/index.js";
export type {
  NodeInfo,
  NodeStatus,
  CpuInfo,
  NodeMemory,
} from "./resources/nodes/index.js";
export * from "./resources/sdn/index.js";
export {
  HostNetwork,
  HostNetworkInterface,
} from "./resources/nodes/network.js";
export type {
  HostNetworkType,
  HostNetworkConfiguration,
  HostNetworkInfo,
  HostNetworkWriteOptions,
  HostNetworkPending,
} from "./resources/nodes/network-types.js";
export * from "./resources/firewall/index.js";

export * from "./resources/storage/index.js";

export type { RequestBody } from "./core/body-types.js";

export * from "./resources/backups/index.js";

export * from "./resources/ceph/index.js";

export {
  LXC,
  ClusterLXC,
  Container,
  LXCConfigBuilder,
} from "./resources/lxc/index.js";
export type {
  LXCConfig,
  LXCCreateOptions,
  LXCCloneOptions,
  LXCMigrateOptions,
  LXCWriteOptions,
} from "./resources/lxc/index.js";

export { Consoles, ConsoleSession } from "./resources/console/index.js";
export type { ConsoleCredentials } from "./resources/console/index.js";

export { Replication, ReplicationJob } from "./resources/replication/index.js";
export type {
  ReplicationConfig,
  ReplicationWriteOptions,
} from "./resources/replication/index.js";

export { HA, HAResources, HAResource, HARules } from "./resources/ha/index.js";
export type {
  HAState,
  HAConfig,
  HAWriteOptions,
  HARule,
  HARuleBase,
} from "./resources/ha/index.js";

export { Metrics } from "./resources/metrics/index.js";
export type { RRDOptions, RRDPoint } from "./resources/metrics/index.js";

export {
  Access,
  ACLs,
  Users,
  UserTokens,
  CreatedToken,
  AccessEntries,
  validateACLPath,
} from "./resources/access/index.js";
export type {
  UserConfig,
  GroupConfig,
  RoleConfig,
  TokenConfig,
  ACLConfig,
} from "./resources/access/index.js";

export { VMMetrics, counterRate } from "./resources/metrics/index.js";
export type {
  VmMetrics,
  VmHistoryPoint,
  VmHistoryOptions,
  MetricsWatchOptions,
  TrafficMetrics,
  DiskMetrics,
  PressureMetrics,
} from "./resources/metrics/index.js";

export {
  Placement,
  PlacementPolicyBuilder,
  defaultPlacementPolicy,
  evaluatePlacement,
  PveCapacityProvider,
} from "./resources/placement/index.js";
export type {
  CapacityProvider,
  CapacityEvidenceRequest,
  CapacitySnapshot,
  NodeCapacity,
  StorageCapacity,
  PlacementReservation,
  PlacementPolicy,
  PlacementStrategy,
  PlacementRequest,
  PlacementCandidate,
  PlacementRejection,
} from "./resources/placement/index.js";

export { Certificates, ACMEAccounts } from "./resources/certificates/index.js";
export type {
  CertificateInfo,
  CertificateInstall,
  ACMEAccountConfig,
} from "./resources/certificates/index.js";

export { inspectCertificateChain } from "./resources/certificates/index.js";
export type { CertificateChainEntry } from "./resources/certificates/index.js";

export { HAGroups } from "./resources/ha/index.js";
export type { HAGroupConfig } from "./resources/ha/index.js";

export {
  Hardware,
  HardwareMappings,
  NodeDevices,
  VMPassthrough,
  serializePCI,
  serializeUSB,
} from "./resources/hardware/index.js";
export type {
  PCIPassthrough,
  USBPassthrough,
  HardwareMappingConfig,
} from "./resources/hardware/index.js";

export { NodeSystem, NodeServices } from "./resources/nodes/system.js";
export type {
  NodeDNSConfig,
  NodeTime,
  NodeLogOptions,
  NodeJournalOptions,
} from "./resources/nodes/system.js";

export { RealmDefinitions } from "./resources/access/index.js";
export type {
  RealmConfig,
  RealmBase,
  DirectoryRealm,
  OpenIDRealm,
} from "./resources/access/index.js";

export {
  serializeLXCNetwork,
  serializeLXCVolume,
  LXCSnapshots,
  LXCConfigurationResource,
} from "./resources/lxc/index.js";
export type {
  LXCNetwork,
  LXCVolume,
  LXCSnapshotInfo,
  LXCConfiguration,
  LXCPendingChange,
} from "./resources/lxc/index.js";

export {
  NodeMetrics,
  ContainerMetrics,
  ClusterMetrics,
} from "./resources/metrics/index.js";
export type {
  NodeMetricsObservation,
  ContainerMetricsObservation,
  ClusterMetricsObservation,
} from "./resources/metrics/index.js";

export type { ReplicationObservation } from "./resources/replication/index.js";

export { ProxmoxFleet } from "./resources/fleet/index.js";
export type {
  FleetOptions,
  FleetRegistration,
  FleetObservation,
  FleetPlacementRequest,
} from "./resources/fleet/index.js";

export { Bulk } from "./resources/bulk/index.js";
export type { BulkOptions, BulkResult } from "./resources/bulk/index.js";

export { summarizeCapacity } from "./resources/capacity/index.js";
export type { CapacityTotals } from "./resources/capacity/index.js";

export { Pools, Pool } from "./resources/pools/index.js";
export type { PoolUpdate } from "./resources/pools/index.js";

export {
  ConfigurationPlan,
  diffConfiguration,
} from "./resources/declarative/index.js";
export type {
  ConfigurationChange,
  NativeConfiguration,
} from "./resources/declarative/index.js";

export {
  ProvisioningExecution,
  VMProvisioningBuilder,
  LXCProvisioningBuilder,
  provisionGuestSoftware,
} from "./resources/provisioning/index.js";
export type {
  ProvisioningStep,
  ProvisioningStage,
  VMProvisioningPlan,
  LXCProvisioningPlan,
} from "./resources/provisioning/index.js";

export {
  InfrastructureTopology,
  resourceTopology,
  topologyIdentity,
} from "./resources/topology/index.js";
export type { TopologyNode, TopologyEdge } from "./resources/topology/index.js";

export { InfrastructureEvents } from "./resources/events/index.js";
export type {
  InfrastructureEvent,
  EventWatchOptions,
  EventSource,
} from "./resources/events/index.js";

export { MetricServers, MetricServer } from "./resources/metrics/servers.js";
export type {
  MetricServerSettings,
  MetricServerCreate,
  InfluxDBSettings,
  GraphiteSettings,
} from "./resources/metrics/servers.js";

export {
  Notifications,
  NotificationConfiguration,
  notificationValue,
} from "./resources/notifications/index.js";
