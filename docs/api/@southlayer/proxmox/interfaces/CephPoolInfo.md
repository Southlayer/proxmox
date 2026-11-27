# Interface: CephPoolInfo

Defined in: [src/resources/ceph/pool-types.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L29)

Native pool discovery/status evidence, with no invented capacity or replication defaults.

## Properties

### crushRule?

> `optional` **crushRule?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L39)

Native numeric CRUSH rule ID.

***

### crushRuleName?

> `optional` **crushRuleName?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L40)

Human-readable CRUSH rule name, when supplied.

***

### id

> **id**: `number`

Defined in: [src/resources/ceph/pool-types.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L31)

Native numeric pool ID.

***

### minSize?

> `optional` **minSize?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L35)

Native current minimum replication size.

***

### name

> **name**: `string`

Defined in: [src/resources/ceph/pool-types.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L30)

Native pool identity.

***

### percentUsed?

> `optional` **percentUsed?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L46)

Utilization percentage, explicitly converted from native ratio ×100.

***

### pgAutoscaleMode?

> `optional` **pgAutoscaleMode?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L38)

Native autoscaler mode.

***

### pgNum?

> `optional` **pgNum?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L36)

Native PG count.

***

### pgNumMin?

> `optional` **pgNumMin?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L37)

Native minimum PG count.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/pool-types.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L50)

Complete native status/list evidence including verbose statistics and application metadata.

***

### size?

> `optional` **size?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L34)

Native current replication size.

***

### targetBytes?

> `optional` **targetBytes?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L48)

Native target bytes hint, not quota/free capacity.

***

### type?

> `optional` **type?**: `string`

Defined in: [src/resources/ceph/pool-types.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L32)

Native pool type when reported by list; status need not include it.

***

### usedBytes?

> `optional` **usedBytes?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L42)

Native current used bytes when available.

***

### usedRatio?

> `optional` **usedRatio?**: `number`

Defined in: [src/resources/ceph/pool-types.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pool-types.ts#L44)

Native used-capacity ratio, 0–1, when available.
