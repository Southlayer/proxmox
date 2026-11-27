# Interface: SDNReadOptions

Defined in: [src/resources/sdn/requests.ts:18](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L18)

Explicit native configuration view; desired is the default.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### pending?

> `optional` **pending?**: `boolean`

Defined in: [src/resources/sdn/requests.ts:22](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L22)

Include native pending differences instead of a running-only view.

***

### running?

> `optional` **running?**: `boolean`

Defined in: [src/resources/sdn/requests.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L20)

Read applied configuration instead of desired configuration.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
