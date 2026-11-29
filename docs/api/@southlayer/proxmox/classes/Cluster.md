# Class: Cluster

Defined in: [src/resources/cluster/cluster.ts:71](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L71)

Cluster-wide reads. Construction never fetches data or allocates VMIDs.

## Constructors

### Constructor

> **new Cluster**(`raw`): `Cluster`

Defined in: [src/resources/cluster/cluster.ts:90](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L90)

Shares authenticated native access.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

Client-local raw API.

#### Returns

`Cluster`

## Methods

### assertVmidAvailable()

> **assertVmidAvailable**(`vmid`, `options?`): `Promise`\<`number`\>

Defined in: [src/resources/cluster/cluster.ts:149](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L149)

Asserts a VMID is free and satisfies cluster next-id policy at request time.

#### Parameters

##### vmid

`number`

Candidate ID; never reserved by this request.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<`number`\>

The candidate when accepted; upstream validation errors propagate rather than meaning false.

***

### configuration()

> **configuration**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/cluster/cluster.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L82)

Reads native Corosync totem settings without modifying quorum or cluster membership.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### findGuest()

> **findGuest**(`vmid`, `options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md) \| `undefined`\>

Defined in: [src/resources/cluster/cluster.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L134)

Finds a visible guest by VMID without caching its migration-sensitive node.

#### Parameters

##### vmid

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md) \| `undefined`\>

***

### guests()

> **guests**(`options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Defined in: [src/resources/cluster/cluster.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L127)

Lists visible QEMU VMs and LXC containers on demand.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Current discovery snapshots; migration can invalidate recorded nodes.

***

### membership()

> **membership**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/cluster/cluster.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L73)

Reads native Corosync membership configuration; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### nextVmid()

> **nextVmid**(`options?`): `Promise`\<`number`\>

Defined in: [src/resources/cluster/cluster.ts:157](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L157)

Returns a free VMID under cluster policy; concurrent allocators must coordinate externally.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`number`\>

***

### resources()

> **resources**(`options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Defined in: [src/resources/cluster/cluster.ts:107](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L107)

Discovers only resources visible through the caller's ACLs.

#### Parameters

##### options?

[`ResourceOptions`](../interfaces/ResourceOptions.md) = `{}`

Optional upstream category and cancellation.

#### Returns

`Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Typed native resources; no implicit per-node requests.

***

### status()

> **status**(`options?`): `Promise`\<[`ClusterStatus`](../interfaces/ClusterStatus.md)[]\>

Defined in: [src/resources/cluster/cluster.ts:96](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L96)

Reads quorum and member status; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`ClusterStatus`](../interfaces/ClusterStatus.md)[]\>

Native cluster/node entries; standalone nodes need not have a cluster entry.
