# Interface: ReadOptions

Defined in: [src/shared/data.ts:5](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L5)

Read-only I/O options for typed resources.

## Extended by

- [`ResourceOptions`](ResourceOptions.md)
- [`TaskWatchOptions`](TaskWatchOptions.md)
- [`TaskLogOptions`](TaskLogOptions.md)
- [`TaskListOptions`](TaskListOptions.md)
- [`HostNetworkWriteOptions`](HostNetworkWriteOptions.md)
- [`GuestWaitOptions`](GuestWaitOptions.md)
- [`GuestFileReadOptions`](GuestFileReadOptions.md)
- [`SDNApplyVerificationOptions`](SDNApplyVerificationOptions.md)
- [`SDNMutationOptions`](SDNMutationOptions.md)
- [`SDNReadOptions`](SDNReadOptions.md)
- [`FirewallWriteOptions`](FirewallWriteOptions.md)
- [`NodeStorageListOptions`](NodeStorageListOptions.md)
- [`StorageContentOptions`](StorageContentOptions.md)
- [`VolumeDeleteOptions`](VolumeDeleteOptions.md)
- [`BackupJobWriteOptions`](BackupJobWriteOptions.md)
- [`BackupPruneOptions`](BackupPruneOptions.md)
- [`CephDaemonDeleteOptions`](CephDaemonDeleteOptions.md)
- [`CephOSDDeleteOptions`](CephOSDDeleteOptions.md)

## Properties

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.
