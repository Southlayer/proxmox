# Interface: SDNApplyVerificationOptions

Defined in: [src/resources/sdn/apply-evidence.ts:18](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L18)

Explicit one-shot observations; never starts a hidden watcher or polls task history.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### logLimit?

> `optional` **logLimit?**: `number`

Defined in: [src/resources/sdn/apply-evidence.ts:24](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L24)

Native parent log page limit, 1–1000, default 1000; truncation is reported.

---

### nodes?

> `optional` **nodes?**: readonly `string`[]

Defined in: [src/resources/sdn/apply-evidence.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L20)

Nodes to observe, at most 128; omitted uses verified reload-attempt log lines.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

---

### zones?

> `optional` **zones?**: readonly `string`[]

Defined in: [src/resources/sdn/apply-evidence.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/apply-evidence.ts#L22)

Expected zones; missing observations remain unknown, never success.
