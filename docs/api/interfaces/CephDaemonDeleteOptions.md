# Interface: CephDaemonDeleteOptions

Defined in: [src/resources/ceph/daemons.ts:52](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L52)

Explicit destructive daemon removal; no implicit replacement/failover strategy.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### destroy

> **destroy**: `true`

Defined in: [src/resources/ceph/daemons.ts:53](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L53)

Acknowledge that removal can affect quorum, manager availability or CephFS.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
