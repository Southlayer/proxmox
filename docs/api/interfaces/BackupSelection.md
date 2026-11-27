# Interface: BackupSelection

Defined in: [src/resources/backups/types.ts:39](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L39)

Explicit guest selection for node backups and cluster schedules.

## Extended by

- [`BackupJobConfiguration`](BackupJobConfiguration.md)

## Properties

### all?

> `optional` **all?**: `boolean`

Defined in: [src/resources/backups/types.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L41)

Select all eligible guests; exclude may narrow it.

---

### exclude?

> `optional` **exclude?**: readonly `number`[]

Defined in: [src/resources/backups/types.ts:43](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L43)

Excluded guest IDs, only with all:true.

---

### pool?

> `optional` **pool?**: `string`

Defined in: [src/resources/backups/types.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L42)

Native resource pool selection, mutually exclusive with vmids/all.

---

### vmids?

> `optional` **vmids?**: readonly `number`[]

Defined in: [src/resources/backups/types.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L40)

Explicit guest IDs; mutually exclusive with all/pool.
