# Interface: FirewallWriteOptions

Defined in: [src/resources/firewall/types.ts:18](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L18)

Optimistic native digest and field removal controls.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### delete?

> `optional` **delete?**: `string`

Defined in: [src/resources/firewall/types.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L22)

Explicit native field names, never supplied high-level aliases.

---

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/firewall/types.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L20)

Native object/list digest, where supported by the operation.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
