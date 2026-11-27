# Interface: HostNetworkWriteOptions

Defined in: [src/resources/nodes/network-types.ts:100](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L100)

Host network update controls; this API exposes no configuration digest.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### delete?

> `optional` **delete?**: readonly `string`[]

Defined in: [src/resources/nodes/network-types.ts:102](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L102)

Explicit native field names to remove, without supplied-field collisions.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
