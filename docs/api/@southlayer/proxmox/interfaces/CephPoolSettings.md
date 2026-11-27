# Interface: CephPoolSettings

Defined in: [src/resources/ceph/pool-types.ts:3](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L3)

Verified native replicated pool settings; hints do not reserve capacity.

## Extended by

- [`CephPoolConfiguration`](CephPoolConfiguration.md)

## Properties

### application?

> `optional` **application?**: `"cephfs"` \| `"rbd"` \| `"rgw"`

Defined in: [src/resources/ceph/pool-types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L9)

Native associated application.

***

### crushRule?

> `optional` **crushRule?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L8)

Existing native CRUSH rule name.

***

### minSize?

> `optional` **minSize?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L5)

Explicit minimum replica count; supply with size to avoid native reset semantics.

***

### pgAutoscaleMode?

> `optional` **pgAutoscaleMode?**: `"off"` \| `"on"` \| `"warn"`

Defined in: [src/resources/ceph/pool-types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L10)

Explicit native autoscaler policy.

***

### pgNum?

> `optional` **pgNum?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L6)

Native PG count, 1–32768.

***

### pgNumMin?

> `optional` **pgNumMin?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L7)

Native minimum PG autoscaler count, 0–32768.

***

### size?

> `optional` **size?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L4)

Explicit replica count, 1–7; supply together with minSize.

***

### targetSize?

> `optional` **targetSize?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L12)

Native autoscaler capacity hint: decimal number with optional K/M/G/T suffix; not a quota.

***

### targetSizeRatio?

> `optional` **targetSizeRatio?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L13)

Native autoscaler target ratio, not a guaranteed capacity allocation.
