# Interface: BackupPerformance

Defined in: [src/resources/backups/types.ts:13](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L13)

Native backup performance limits, requiring Sys.Modify on /.

## Properties

### maxWorkers?

> `optional` **maxWorkers?**: `number`

Defined in: [src/resources/backups/types.ts:14](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L14)

Concurrent VM I/O workers, 1–256.

***

### pbsEntriesMax?

> `optional` **pbsEntriesMax?**: `number`

Defined in: [src/resources/backups/types.ts:15](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L15)

Maximum PBS container catalogue entries in memory, positive integer.
