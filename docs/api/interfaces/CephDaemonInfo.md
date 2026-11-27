# Interface: CephDaemonInfo

Defined in: [src/resources/ceph/daemons.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L33)

Native daemon discovery, retaining scope-specific optional fields without fabricated state.

## Properties

### address?

> `optional` **address?**: `string`

Defined in: [src/resources/ceph/daemons.ts:36](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L36)

Native advertised Ceph address/vector, not parsed as a single IP.

***

### filesystem?

> `optional` **filesystem?**: `string` \| `null`

Defined in: [src/resources/ceph/daemons.ts:43](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L43)

CephFS association; native null for unbound standby is preserved.

***

### host?

> `optional` **host?**: `string`

Defined in: [src/resources/ceph/daemons.ts:35](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L35)

Native host association, if supplied.

***

### id

> **id**: `string`

Defined in: [src/resources/ceph/daemons.ts:34](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L34)

Native daemon identity.

***

### quorum?

> `optional` **quorum?**: `boolean`

Defined in: [src/resources/ceph/daemons.ts:39](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L39)

Native MON quorum membership, when supplied.

***

### rank?

> `optional` **rank?**: `number`

Defined in: [src/resources/ceph/daemons.ts:41](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L41)

Native daemon rank; -1 may identify a standby MDS.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/daemons.ts:47](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L47)

Complete native daemon metadata, including local service/data-directory evidence.

***

### standbyReplay?

> `optional` **standbyReplay?**: `boolean`

Defined in: [src/resources/ceph/daemons.ts:46](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L46)

Native MDS replay-standby state.

***

### state?

> `optional` **state?**: `string`

Defined in: [src/resources/ceph/daemons.ts:38](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L38)

Native MGR/MDS state when supplied.

***

### version?

> `optional` **version?**: `string`

Defined in: [src/resources/ceph/daemons.ts:45](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L45)

Full native Ceph daemon version.
