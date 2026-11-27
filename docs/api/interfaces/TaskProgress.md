# Interface: TaskProgress

Defined in: [src/tasks/monitor-types.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L29)

Progress based on actual operation evidence; null means unknown.

## Extends

- [`TaskTransferProgress`](TaskTransferProgress.md)

## Properties

### guestId?

> `optional` **guestId?**: `number`

Defined in: [src/tasks/monitor-types.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L15)

Guest whose transfer is evidenced by this page, if explicitly identifiable.

#### Inherited from

[`TaskTransferProgress`](TaskTransferProgress.md).[`guestId`](TaskTransferProgress.md#guestid)

---

### nativeReadRate?

> `optional` **nativeReadRate?**: `string`

Defined in: [src/tasks/monitor-types.ts:11](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L11)

Source-rendered read throughput with its native unit, not a calculated rate.

#### Inherited from

[`TaskTransferProgress`](TaskTransferProgress.md).[`nativeReadRate`](TaskTransferProgress.md#nativereadrate)

---

### nativeTotal?

> `optional` **nativeTotal?**: `string`

Defined in: [src/tasks/monitor-types.ts:9](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L9)

Source-rendered target with its native unit; may describe dirty blocks rather than full disks.

#### Inherited from

[`TaskTransferProgress`](TaskTransferProgress.md).[`nativeTotal`](TaskTransferProgress.md#nativetotal)

---

### nativeTransferred?

> `optional` **nativeTransferred?**: `string`

Defined in: [src/tasks/monitor-types.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L7)

Source-rendered amount with its native unit; may be rounded, never treated as exact bytes.

#### Inherited from

[`TaskTransferProgress`](TaskTransferProgress.md).[`nativeTransferred`](TaskTransferProgress.md#nativetransferred)

---

### nativeWriteRate?

> `optional` **nativeWriteRate?**: `string`

Defined in: [src/tasks/monitor-types.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L13)

Source-rendered write throughput with its native unit, not a calculated rate.

#### Inherited from

[`TaskTransferProgress`](TaskTransferProgress.md).[`nativeWriteRate`](TaskTransferProgress.md#nativewriterate)

---

### percent

> **percent**: `number` \| `null`

Defined in: [src/tasks/monitor-types.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L33)

Reliable percentage, 0–100, or null.

---

### phase?

> `optional` **phase?**: `string`

Defined in: [src/tasks/monitor-types.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L41)

Operation-specific phase, if the parser can establish it.

---

### phasePercent?

> `optional` **phasePercent?**: `number`

Defined in: [src/tasks/monitor-types.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L35)

Reliable percentage of the named transfer phase only; never an aggregate operation percentage.

---

### retained?

> `optional` **retained?**: `boolean`

Defined in: [src/tasks/monitor-types.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L37)

True when evidence came from an earlier log page; not a newly observed percentage.

---

### source

> **source**: `"unknown"` \| `"api"` \| `"log"` \| `"estimated"`

Defined in: [src/tasks/monitor-types.ts:39](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L39)

Evidence origin; no universal percentage is invented.

---

### status

> **status**: [`TaskState`](../type-aliases/TaskState.md)

Defined in: [src/tasks/monitor-types.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L31)

Current normalized task lifecycle.

---

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/tasks/monitor-types.ts:5](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L5)

Exact source-reported total bytes, only when safely representable.

#### Inherited from

[`TaskTransferProgress`](TaskTransferProgress.md).[`totalBytes`](TaskTransferProgress.md#totalbytes)

---

### transferredBytes?

> `optional` **transferredBytes?**: `number`

Defined in: [src/tasks/monitor-types.ts:3](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/monitor-types.ts#L3)

Exact source-reported transferred bytes, only when safely representable.

#### Inherited from

[`TaskTransferProgress`](TaskTransferProgress.md).[`transferredBytes`](TaskTransferProgress.md#transferredbytes)
