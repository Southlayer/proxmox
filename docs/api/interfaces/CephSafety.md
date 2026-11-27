# Interface: CephSafety

Defined in: [src/resources/ceph/types.ts:96](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L96)

Heuristic native safety evidence, not a reservation or quorum/data-safety guarantee.

## Properties

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/types.ts:100](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L100)

Complete native evidence.

***

### safe

> **safe**: `boolean`

Defined in: [src/resources/ceph/types.ts:97](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L97)

Native reported safety. False is never inferred as true.

***

### status?

> `optional` **status?**: `string`

Defined in: [src/resources/ceph/types.ts:98](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L98)

Native explanation when supplied; treat as operationally sensitive.
