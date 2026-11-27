# Interface: CephDaemonDeleteOptions

Defined in: [src/resources/ceph/daemons.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L52)

Explicit destructive daemon removal; no implicit replacement/failover strategy.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### destroy

> **destroy**: `true`

Defined in: [src/resources/ceph/daemons.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L53)

Acknowledge that removal can affect quorum, manager availability or CephFS.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
