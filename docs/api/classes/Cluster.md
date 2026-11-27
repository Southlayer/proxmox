# Class: Cluster

Defined in: [src/resources/cluster/cluster.ts:71](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/cluster.ts#L71)

Cluster-wide reads. Construction never fetches data or allocates VMIDs.

## Constructors

### Constructor

> **new Cluster**(`raw`): `Cluster`

Defined in: [src/resources/cluster/cluster.ts:73](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/cluster.ts#L73)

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

Defined in: [src/resources/cluster/cluster.ts:132](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/cluster.ts#L132)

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

---

### findGuest()

> **findGuest**(`vmid`, `options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md) \| `undefined`\>

Defined in: [src/resources/cluster/cluster.ts:117](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/cluster.ts#L117)

Finds a visible guest by VMID without caching its migration-sensitive node.

#### Parameters

##### vmid

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md) \| `undefined`\>

---

### guests()

> **guests**(`options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Defined in: [src/resources/cluster/cluster.ts:110](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/cluster.ts#L110)

Lists visible QEMU VMs and LXC containers on demand.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Current discovery snapshots; migration can invalidate recorded nodes.

---

### nextVmid()

> **nextVmid**(`options?`): `Promise`\<`number`\>

Defined in: [src/resources/cluster/cluster.ts:140](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/cluster.ts#L140)

Returns a free VMID under cluster policy; concurrent allocators must coordinate externally.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`number`\>

---

### resources()

> **resources**(`options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Defined in: [src/resources/cluster/cluster.ts:90](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/cluster.ts#L90)

Discovers only resources visible through the caller's ACLs.

#### Parameters

##### options?

[`ResourceOptions`](../interfaces/ResourceOptions.md) = `{}`

Optional upstream category and cancellation.

#### Returns

`Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Typed native resources; no implicit per-node requests.

---

### status()

> **status**(`options?`): `Promise`\<[`ClusterStatus`](../interfaces/ClusterStatus.md)[]\>

Defined in: [src/resources/cluster/cluster.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/cluster.ts#L79)

Reads quorum and member status; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`ClusterStatus`](../interfaces/ClusterStatus.md)[]\>

Native cluster/node entries; standalone nodes need not have a cluster entry.
