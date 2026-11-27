# Interface: BackupPerformance

Defined in: [src/resources/backups/types.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L13)

Native backup performance limits, requiring Sys.Modify on /.

## Properties

### maxWorkers?

> `optional` **maxWorkers?**: `number`

Defined in: [src/resources/backups/types.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L14)

Concurrent VM I/O workers, 1–256.

---

### pbsEntriesMax?

> `optional` **pbsEntriesMax?**: `number`

Defined in: [src/resources/backups/types.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L15)

Maximum PBS container catalogue entries in memory, positive integer.
