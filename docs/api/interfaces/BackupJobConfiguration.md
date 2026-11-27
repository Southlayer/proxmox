# Interface: BackupJobConfiguration

Defined in: [src/resources/backups/types.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L48)

Cluster-wide native backup schedule, not a local cron process.

## Extends

- [`BackupOptions`](BackupOptions.md)
- [`BackupSelection`](BackupSelection.md)

## Properties

### all?

> `optional` **all?**: `boolean`

Defined in: [src/resources/backups/types.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L41)

Select all eligible guests; exclude may narrow it.

#### Inherited from

[`BackupSelection`](BackupSelection.md).[`all`](BackupSelection.md#all)

---

### bandwidthKiB?

> `optional` **bandwidthKiB?**: `number`

Defined in: [src/resources/backups/types.ts:24](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L24)

I/O bandwidth in KiB/s; zero means native unlimited.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`bandwidthKiB`](BackupOptions.md#bandwidthkib)

---

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/backups/types.ts:54](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L54)

Human-readable job description.

---

### compression?

> `optional` **compression?**: `"none"` \| `"gzip"` \| `"lzo"` \| `"zstd"`

Defined in: [src/resources/backups/types.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L22)

Native compressor; none maps to native 0.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`compression`](BackupOptions.md#compression)

---

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/resources/backups/types.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L52)

Enable/disable the native scheduler entry.

---

### exclude?

> `optional` **exclude?**: readonly `number`[]

Defined in: [src/resources/backups/types.ts:43](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L43)

Excluded guest IDs, only with all:true.

#### Inherited from

[`BackupSelection`](BackupSelection.md).[`exclude`](BackupSelection.md#exclude)

---

### id

> **id**: `string`

Defined in: [src/resources/backups/types.ts:49](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L49)

Explicit stable native job identity.

---

### ioPriority?

> `optional` **ioPriority?**: `number`

Defined in: [src/resources/backups/types.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L25)

Native I/O scheduling priority, 0–8.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`ioPriority`](BackupOptions.md#iopriority)

---

### lockWaitMinutes?

> `optional` **lockWaitMinutes?**: `number`

Defined in: [src/resources/backups/types.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L36)

Native lock wait in minutes.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`lockWaitMinutes`](BackupOptions.md#lockwaitminutes)

---

### mode?

> `optional` **mode?**: `"stop"` \| `"suspend"` \| `"snapshot"`

Defined in: [src/resources/backups/types.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L20)

snapshot avoids deliberate shutdown; suspend/stop explicitly affect guest execution.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`mode`](BackupOptions.md#mode)

---

### node?

> `optional` **node?**: `string`

Defined in: [src/resources/backups/types.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L51)

Optional restriction to one Proxmox node.

---

### notes?

> `optional` **notes?**: `string`

Defined in: [src/resources/backups/types.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L32)

Native single-line notes template, e.g. {{guestname}}.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`notes`](BackupOptions.md#notes)

---

### notificationMode?

> `optional` **notificationMode?**: `"auto"` \| `"none"` \| `"legacy-sendmail"` \| `"notification-system"`

Defined in: [src/resources/backups/types.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L33)

Native notification selection; no SDK-owned email is sent.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`notificationMode`](BackupOptions.md#notificationmode)

---

### performance?

> `optional` **performance?**: [`BackupPerformance`](BackupPerformance.md)

Defined in: [src/resources/backups/types.ts:28](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L28)

Native per-backup performance controls.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`performance`](BackupOptions.md#performance)

---

### pigzThreads?

> `optional` **pigzThreads?**: `number`

Defined in: [src/resources/backups/types.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L27)

Gzip pigz threads; zero disables pigz.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`pigzThreads`](BackupOptions.md#pigzthreads)

---

### pool?

> `optional` **pool?**: `string`

Defined in: [src/resources/backups/types.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L42)

Native resource pool selection, mutually exclusive with vmids/all.

#### Inherited from

[`BackupSelection`](BackupSelection.md).[`pool`](BackupSelection.md#pool)

---

### protected?

> `optional` **protected?**: `boolean`

Defined in: [src/resources/backups/types.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L31)

Protect new backups when the backend supports protection.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`protected`](BackupOptions.md#protected)

---

### pruneAfterBackup?

> `optional` **pruneAfterBackup?**: `boolean`

Defined in: [src/resources/backups/types.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L30)

Explicitly allow native post-backup pruning; default false on creation. Destructive.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`pruneAfterBackup`](BackupOptions.md#pruneafterbackup)

---

### repeatMissed?

> `optional` **repeatMissed?**: `boolean`

Defined in: [src/resources/backups/types.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L53)

Native missed-run behavior.

---

### retention?

> `optional` **retention?**: [`BackupRetention`](BackupRetention.md)

Defined in: [src/resources/backups/types.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L29)

Native retention preferences; alone never enables pruning.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`retention`](BackupOptions.md#retention)

---

### schedule

> **schedule**: `string`

Defined in: [src/resources/backups/types.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L50)

Native PVE calendar expression, up to 128 characters. Validated by PVE.

---

### stopWaitMinutes?

> `optional` **stopWaitMinutes?**: `number`

Defined in: [src/resources/backups/types.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L35)

Native stop wait in minutes.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`stopWaitMinutes`](BackupOptions.md#stopwaitminutes)

---

### storage

> **storage**: `string`

Defined in: [src/resources/backups/types.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L19)

Existing target backup storage.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`storage`](BackupOptions.md#storage)

---

### vmids?

> `optional` **vmids?**: readonly `number`[]

Defined in: [src/resources/backups/types.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L40)

Explicit guest IDs; mutually exclusive with all/pool.

#### Inherited from

[`BackupSelection`](BackupSelection.md).[`vmids`](BackupSelection.md#vmids)

---

### zstdThreads?

> `optional` **zstdThreads?**: `number`

Defined in: [src/resources/backups/types.ts:26](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/types.ts#L26)

Zstd compressor threads; zero uses half the cores natively.

#### Inherited from

[`BackupOptions`](BackupOptions.md).[`zstdThreads`](BackupOptions.md#zstdthreads)
