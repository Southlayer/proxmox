# Interface: HostNetworkPending

Defined in: [src/resources/nodes/network-types.ts:105](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/nodes/network-types.ts#L105)

Desired interfaces and the native changes attribute, without guessing its format.

## Properties

### changes

> **changes**: `unknown`

Defined in: [src/resources/nodes/network-types.ts:109](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/nodes/network-types.ts#L109)

Native changes metadata, absent when not supplied; no fabricated rollback plan.

***

### interfaces

> **interfaces**: readonly [`HostNetworkInfo`](HostNetworkInfo.md)[]

Defined in: [src/resources/nodes/network-types.ts:107](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/nodes/network-types.ts#L107)

Native desired configuration records.
