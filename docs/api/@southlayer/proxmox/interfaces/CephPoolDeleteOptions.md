# Interface: CephPoolDeleteOptions

Defined in: [src/resources/ceph/pool-types.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L59)

Explicit pool destruction; storage definitions and EC profiles are retained unless separately requested.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### destroy

> **destroy**: `true`

Defined in: [src/resources/ceph/pool-types.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L60)

Acknowledge irreversible pool data loss.

***

### force?

> `optional` **force?**: `boolean`

Defined in: [src/resources/ceph/pool-types.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L61)

Explicitly bypass native in-use checks. Dangerous; default false.

***

### removeErasureProfile?

> `optional` **removeErasureProfile?**: `boolean`

Defined in: [src/resources/ceph/pool-types.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L62)

Explicitly remove the native EC profile when applicable; default false.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
