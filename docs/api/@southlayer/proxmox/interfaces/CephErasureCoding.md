# Interface: CephErasureCoding

Defined in: [src/resources/ceph/pool-types.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L16)

Native erasure coding creates a data pool plus an accompanying replicated metadata pool.

## Properties

### codingChunks

> **codingChunks**: `number`

Defined in: [src/resources/ceph/pool-types.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L18)

Native m, at least one coding chunk.

***

### dataChunks

> **dataChunks**: `number`

Defined in: [src/resources/ceph/pool-types.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L17)

Native k, at least two data chunks.

***

### deviceClass?

> `optional` **deviceClass?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L20)

Native CRUSH device class.

***

### failureDomain?

> `optional` **failureDomain?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L19)

Native CRUSH failure domain, if overriding host.

***

### profile?

> `optional` **profile?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L21)

Existing profile; native verifies it exists. Omission may create a native profile.
