# Interface: CephFlagInfo

Defined in: [src/resources/ceph/flags.ts:30](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/flags.ts#L30)

Native OSD flag state/description, not a health or maintenance lease.

## Properties

### description

> **description**: `string`

Defined in: [src/resources/ceph/flags.ts:32](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/flags.ts#L32)

Source-reported operational consequences.

***

### name

> **name**: `string`

Defined in: [src/resources/ceph/flags.ts:31](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/flags.ts#L31)

Native flag identifier, including future reported names.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/flags.ts:34](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/flags.ts#L34)

Complete native evidence.

***

### value

> **value**: `boolean`

Defined in: [src/resources/ceph/flags.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/flags.ts#L33)

Native current boolean state.
