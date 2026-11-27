# Interface: CephPoolConfiguration

Defined in: [src/resources/ceph/pool-types.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L24)

Explicit pool creation; storage registration is always a separate Phase 7 operation.

## Extends

- [`CephPoolSettings`](CephPoolSettings.md)

## Properties

### application?

> `optional` **application?**: `"cephfs"` \| `"rbd"` \| `"rgw"`

Defined in: [src/resources/ceph/pool-types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L9)

Native associated application.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`application`](CephPoolSettings.md#application)

***

### crushRule?

> `optional` **crushRule?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L8)

Existing native CRUSH rule name.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`crushRule`](CephPoolSettings.md#crushrule)

***

### erasureCoding?

> `optional` **erasureCoding?**: [`CephErasureCoding`](CephErasureCoding.md)

Defined in: [src/resources/ceph/pool-types.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L26)

Optional native RBD erasure coding; replication options then apply to its metadata pool.

***

### minSize?

> `optional` **minSize?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L5)

Explicit minimum replica count; supply with size to avoid native reset semantics.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`minSize`](CephPoolSettings.md#minsize)

***

### name

> **name**: `string`

Defined in: [src/resources/ceph/pool-types.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L25)

Explicit new pool identity. EC creates name-data and name-metadata.

***

### pgAutoscaleMode?

> `optional` **pgAutoscaleMode?**: `"off"` \| `"on"` \| `"warn"`

Defined in: [src/resources/ceph/pool-types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L10)

Explicit native autoscaler policy.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`pgAutoscaleMode`](CephPoolSettings.md#pgautoscalemode)

***

### pgNum?

> `optional` **pgNum?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L6)

Native PG count, 1–32768.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`pgNum`](CephPoolSettings.md#pgnum)

***

### pgNumMin?

> `optional` **pgNumMin?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L7)

Native minimum PG autoscaler count, 0–32768.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`pgNumMin`](CephPoolSettings.md#pgnummin)

***

### size?

> `optional` **size?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L4)

Explicit replica count, 1–7; supply together with minSize.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`size`](CephPoolSettings.md#size)

***

### targetSize?

> `optional` **targetSize?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L12)

Native autoscaler capacity hint: decimal number with optional K/M/G/T suffix; not a quota.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`targetSize`](CephPoolSettings.md#targetsize)

***

### targetSizeRatio?

> `optional` **targetSizeRatio?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L13)

Native autoscaler target ratio, not a guaranteed capacity allocation.

#### Inherited from

[`CephPoolSettings`](CephPoolSettings.md).[`targetSizeRatio`](CephPoolSettings.md#targetsizeratio)
