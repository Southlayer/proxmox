# Interface: ReadOptions

Defined in: [src/shared/data.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L5)

Read-only I/O options for typed resources.

## Extended by

- [`ReplicationWriteOptions`](../replication/interfaces/ReplicationWriteOptions.md)
- [`HAWriteOptions`](../ha/interfaces/HAWriteOptions.md)
- [`ResourceOptions`](ResourceOptions.md)
- [`TaskWatchOptions`](TaskWatchOptions.md)
- [`TaskLogOptions`](TaskLogOptions.md)
- [`TaskListOptions`](TaskListOptions.md)
- [`HostNetworkWriteOptions`](HostNetworkWriteOptions.md)
- [`LXCCreateOptions`](LXCCreateOptions.md)
- [`LXCCloneOptions`](LXCCloneOptions.md)
- [`LXCMigrateOptions`](LXCMigrateOptions.md)
- [`LXCWriteOptions`](LXCWriteOptions.md)
- [`RRDOptions`](RRDOptions.md)
- [`VmHistoryOptions`](VmHistoryOptions.md)
- [`MetricsWatchOptions`](MetricsWatchOptions.md)
- [`PlacementRequest`](PlacementRequest.md)
- [`NodeLogOptions`](NodeLogOptions.md)
- [`NodeJournalOptions`](NodeJournalOptions.md)
- [`FleetOptions`](FleetOptions.md)
- [`GuestWaitOptions`](GuestWaitOptions.md)
- [`GuestFileReadOptions`](GuestFileReadOptions.md)
- [`SDNApplyVerificationOptions`](SDNApplyVerificationOptions.md)
- [`SDNMutationOptions`](SDNMutationOptions.md)
- [`SDNReadOptions`](SDNReadOptions.md)
- [`FabricWriteOptions`](FabricWriteOptions.md)
- [`RoutingWriteOptions`](RoutingWriteOptions.md)
- [`FirewallWriteOptions`](FirewallWriteOptions.md)
- [`NodeStorageListOptions`](NodeStorageListOptions.md)
- [`StorageContentOptions`](StorageContentOptions.md)
- [`VolumeDeleteOptions`](VolumeDeleteOptions.md)
- [`ImageCatalogOptions`](ImageCatalogOptions.md)
- [`BackupJobWriteOptions`](BackupJobWriteOptions.md)
- [`BackupPruneOptions`](BackupPruneOptions.md)
- [`CephDaemonDeleteOptions`](CephDaemonDeleteOptions.md)
- [`CephOSDDeleteOptions`](CephOSDDeleteOptions.md)
- [`CephPoolUpdateOptions`](CephPoolUpdateOptions.md)
- [`CephPoolDeleteOptions`](CephPoolDeleteOptions.md)
- [`CephFilesystemDeleteOptions`](CephFilesystemDeleteOptions.md)
- [`ConfigurationPlanningOptions`](../declarative/interfaces/ConfigurationPlanningOptions.md)
- [`TopologyDiscoveryOptions`](../topology/interfaces/TopologyDiscoveryOptions.md)

## Properties

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.
