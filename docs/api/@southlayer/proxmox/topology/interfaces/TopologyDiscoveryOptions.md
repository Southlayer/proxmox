# Interface: TopologyDiscoveryOptions

Defined in: [src/resources/topology/discovery.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/discovery.ts#L24)

Explicit bounded native detail collection.

## Extends

- [`ReadOptions`](../../interfaces/ReadOptions.md)

## Properties

### include?

> `optional` **include?**: readonly (`"all"` \| [`TopologySection`](../type-aliases/TopologySection.md))[]

Defined in: [src/resources/topology/discovery.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/discovery.ts#L25)

Additional verified inventories; all expands the documented families.

***

### maxGuestConfigs?

> `optional` **maxGuestConfigs?**: `number`

Defined in: [src/resources/topology/discovery.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/discovery.ts#L28)

Maximum per-guest config reads, 1–10000; default 1000. Truncation is reported.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](../../interfaces/ReadOptions.md).[`signal`](../../interfaces/ReadOptions.md#signal)

***

### strict?

> `optional` **strict?**: `boolean`

Defined in: [src/resources/topology/discovery.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/discovery.ts#L29)

Reject unavailable detail sections rather than returning a partial graph.
