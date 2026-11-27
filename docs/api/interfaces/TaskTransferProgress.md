# Interface: TaskTransferProgress

Defined in: [src/tasks/monitor-types.ts:2](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L2)

Optional operation-specific transfer evidence; missing values are never calculated from guesses.

## Extended by

- [`TaskProgress`](TaskProgress.md)

## Properties

### guestId?

> `optional` **guestId?**: `number`

Defined in: [src/tasks/monitor-types.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L15)

Guest whose transfer is evidenced by this page, if explicitly identifiable.

---

### nativeReadRate?

> `optional` **nativeReadRate?**: `string`

Defined in: [src/tasks/monitor-types.ts:11](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L11)

Source-rendered read throughput with its native unit, not a calculated rate.

---

### nativeTotal?

> `optional` **nativeTotal?**: `string`

Defined in: [src/tasks/monitor-types.ts:9](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L9)

Source-rendered target with its native unit; may describe dirty blocks rather than full disks.

---

### nativeTransferred?

> `optional` **nativeTransferred?**: `string`

Defined in: [src/tasks/monitor-types.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L7)

Source-rendered amount with its native unit; may be rounded, never treated as exact bytes.

---

### nativeWriteRate?

> `optional` **nativeWriteRate?**: `string`

Defined in: [src/tasks/monitor-types.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L13)

Source-rendered write throughput with its native unit, not a calculated rate.

---

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/tasks/monitor-types.ts:5](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L5)

Exact source-reported total bytes, only when safely representable.

---

### transferredBytes?

> `optional` **transferredBytes?**: `number`

Defined in: [src/tasks/monitor-types.ts:3](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L3)

Exact source-reported transferred bytes, only when safely representable.
