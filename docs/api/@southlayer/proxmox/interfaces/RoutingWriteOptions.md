# Interface: RoutingWriteOptions

Defined in: src/resources/sdn/routing.ts:13

Explicit native routing concurrency controls; apply remains separate.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: src/resources/sdn/routing.ts:14

Native config digest where the endpoint supports it.

***

### lockToken?

> `optional` **lockToken?**: `string`

Defined in: src/resources/sdn/routing.ts:15

Existing native SDN lock ownership token.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
