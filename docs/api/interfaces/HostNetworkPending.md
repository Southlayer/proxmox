# Interface: HostNetworkPending

Defined in: [src/resources/nodes/network-types.ts:105](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L105)

Desired interfaces and the native changes attribute, without guessing its format.

## Properties

### changes

> **changes**: `unknown`

Defined in: [src/resources/nodes/network-types.ts:109](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L109)

Native changes metadata, absent when not supplied; no fabricated rollback plan.

---

### interfaces

> **interfaces**: readonly [`HostNetworkInfo`](HostNetworkInfo.md)[]

Defined in: [src/resources/nodes/network-types.ts:107](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L107)

Native desired configuration records.
