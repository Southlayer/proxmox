# Interface: FabricWriteOptions

Defined in: [src/resources/sdn/fabric-types.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L30)

Explicit native config concurrency and lock controls.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### delete?

> `optional` **delete?**: readonly `string`[]

Defined in: [src/resources/sdn/fabric-types.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L33)

Explicit native optional property removal, repeated array keys.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L31)

Native configuration SHA-1 digest.

***

### lockToken?

> `optional` **lockToken?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L32)

Existing native SDN lock token; SDK never acquires/relinquishes implicitly.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
