# Class: Cluster

Defined in: [src/resources/cluster/cluster.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L72)

Cluster-wide reads. Construction never fetches data or allocates VMIDs.

## Constructors

### Constructor

> **new Cluster**(`raw`): `Cluster`

Defined in: [src/resources/cluster/cluster.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L95)

Shares authenticated native access.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

Client-local raw API.

#### Returns

`Cluster`

## Accessors

### metrics

#### Get Signature

> **get** **metrics**(): [`ClusterMetrics`](ClusterMetrics.md)

Defined in: [src/resources/cluster/cluster.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L74)

Explicit ACL-visible native resource metrics, without unsafe aggregate totals.

##### Returns

[`ClusterMetrics`](ClusterMetrics.md)

## Methods

### assertVmidAvailable()

> **assertVmidAvailable**(`vmid`, `options?`): `Promise`\<`number`\>

Defined in: [src/resources/cluster/cluster.ts:154](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L154)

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

Defined in: [src/resources/cluster/cluster.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L87)

Reads native Corosync totem settings without modifying quorum or cluster membership.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### findGuest()

> **findGuest**(`vmid`, `options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md) \| `undefined`\>

Defined in: [src/resources/cluster/cluster.ts:139](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L139)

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

Defined in: [src/resources/cluster/cluster.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L132)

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

Defined in: [src/resources/cluster/cluster.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L78)

Reads native Corosync membership configuration; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### nextVmid()

> **nextVmid**(`options?`): `Promise`\<`number`\>

Defined in: [src/resources/cluster/cluster.ts:162](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L162)

Returns a free VMID under cluster policy; concurrent allocators must coordinate externally.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`number`\>

***

### resources()

> **resources**(`options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Defined in: [src/resources/cluster/cluster.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L112)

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

Defined in: [src/resources/cluster/cluster.ts:101](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/cluster.ts#L101)

Reads quorum and member status; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`ClusterStatus`](../interfaces/ClusterStatus.md)[]\>

Native cluster/node entries; standalone nodes need not have a cluster entry.
