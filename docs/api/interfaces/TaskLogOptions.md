# Interface: TaskLogOptions

Defined in: [src/tasks/types.ts:70](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/types.ts#L70)

Safe log pagination. Native limit=0 means unbounded and is intentionally rejected.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Extended by

- [`TaskProgressOptions`](TaskProgressOptions.md)

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [src/tasks/types.ts:74](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/types.ts#L74)

Page size, 1–1000; default 50.

---

### offset?

> `optional` **offset?**: `number`

Defined in: [src/tasks/types.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/types.ts#L72)

Zero-based upstream start offset; default zero.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
