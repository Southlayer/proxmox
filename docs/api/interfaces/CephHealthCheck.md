# Interface: CephHealthCheck

Defined in: [src/resources/ceph/types.ts:15](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L15)

Native health check evidence; unknown future properties remain in raw.

## Properties

### message?

> `optional` **message?**: `string`

Defined in: [src/resources/ceph/types.ts:17](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L17)

Native summary, potentially operationally sensitive.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/types.ts:19](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L19)

Complete native check detail.

***

### severity?

> `optional` **severity?**: `string`

Defined in: [src/resources/ceph/types.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L16)

Native severity such as HEALTH_WARN.
