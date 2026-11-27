# Interface: VolumeDeleteOptions

Defined in: [src/resources/storage/node-types.ts:78](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L78)

Explicit volume destruction, never inferred from unused/orphaned state.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### delay?

> `optional` **delay?**: `number`

Defined in: [src/resources/storage/node-types.ts:80](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L80)

Native synchronous wait in seconds, 1–30; omission returns a task.

---

### destroy

> **destroy**: `true`

Defined in: [src/resources/storage/node-types.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L79)

Required confirmation of irreversible content deletion.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
