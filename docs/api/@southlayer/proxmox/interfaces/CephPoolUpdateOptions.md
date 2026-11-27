# Interface: CephPoolUpdateOptions

Defined in: [src/resources/ceph/pool-types.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L55)

Explicit replica-reduction opt-in; no native pool digest is exposed by the pinned API.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### allowReplicationReduction?

> `optional` **allowReplicationReduction?**: `boolean`

Defined in: [src/resources/ceph/pool-types.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L56)

Allow an explicitly requested replica/minimum reduction after current-state inspection. Not an atomic guarantee.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
