# Interface: BackupOptions

Defined in: [src/resources/backups/types.ts:18](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L18)

Explicit vzdump settings. Server defaults apply only where documented; pruning defaults off in this SDK.

## Extended by

- [`BackupJobConfiguration`](BackupJobConfiguration.md)

## Properties

### bandwidthKiB?

> `optional` **bandwidthKiB?**: `number`

Defined in: [src/resources/backups/types.ts:24](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L24)

I/O bandwidth in KiB/s; zero means native unlimited.

***

### compression?

> `optional` **compression?**: `"none"` \| `"gzip"` \| `"lzo"` \| `"zstd"`

Defined in: [src/resources/backups/types.ts:22](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L22)

Native compressor; none maps to native 0.

***

### ioPriority?

> `optional` **ioPriority?**: `number`

Defined in: [src/resources/backups/types.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L25)

Native I/O scheduling priority, 0–8.

***

### lockWaitMinutes?

> `optional` **lockWaitMinutes?**: `number`

Defined in: [src/resources/backups/types.ts:36](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L36)

Native lock wait in minutes.

***

### mode?

> `optional` **mode?**: `"stop"` \| `"suspend"` \| `"snapshot"`

Defined in: [src/resources/backups/types.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L20)

snapshot avoids deliberate shutdown; suspend/stop explicitly affect guest execution.

***

### notes?

> `optional` **notes?**: `string`

Defined in: [src/resources/backups/types.ts:32](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L32)

Native single-line notes template, e.g. {{guestname}}.

***

### notificationMode?

> `optional` **notificationMode?**: `"auto"` \| `"none"` \| `"legacy-sendmail"` \| `"notification-system"`

Defined in: [src/resources/backups/types.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L33)

Native notification selection; no SDK-owned email is sent.

***

### performance?

> `optional` **performance?**: [`BackupPerformance`](BackupPerformance.md)

Defined in: [src/resources/backups/types.ts:28](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L28)

Native per-backup performance controls.

***

### pigzThreads?

> `optional` **pigzThreads?**: `number`

Defined in: [src/resources/backups/types.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L27)

Gzip pigz threads; zero disables pigz.

***

### protected?

> `optional` **protected?**: `boolean`

Defined in: [src/resources/backups/types.ts:31](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L31)

Protect new backups when the backend supports protection.

***

### pruneAfterBackup?

> `optional` **pruneAfterBackup?**: `boolean`

Defined in: [src/resources/backups/types.ts:30](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L30)

Explicitly allow native post-backup pruning; default false on creation. Destructive.

***

### retention?

> `optional` **retention?**: [`BackupRetention`](BackupRetention.md)

Defined in: [src/resources/backups/types.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L29)

Native retention preferences; alone never enables pruning.

***

### stopWaitMinutes?

> `optional` **stopWaitMinutes?**: `number`

Defined in: [src/resources/backups/types.ts:35](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L35)

Native stop wait in minutes.

***

### storage

> **storage**: `string`

Defined in: [src/resources/backups/types.ts:19](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L19)

Existing target backup storage.

***

### zstdThreads?

> `optional` **zstdThreads?**: `number`

Defined in: [src/resources/backups/types.ts:26](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L26)

Zstd compressor threads; zero uses half the cores natively.
