# Interface: BackupJobInfo

Defined in: [src/resources/backups/types.ts:59](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L59)

Native scheduled job evidence, not evidence of a running or successful backup.

## Properties

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/resources/backups/types.ts:62](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L62)

Native scheduler enabled state.

---

### id

> **id**: `string`

Defined in: [src/resources/backups/types.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L60)

Native job identifier.

---

### nextRun?

> `optional` **nextRun?**: `number`

Defined in: [src/resources/backups/types.ts:63](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L63)

Next scheduled time, seconds since Unix epoch, if supplied by list.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/backups/types.ts:65](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L65)

Complete native configuration/scheduling metadata.

---

### schedule?

> `optional` **schedule?**: `string`

Defined in: [src/resources/backups/types.ts:61](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L61)

Native schedule expression.
