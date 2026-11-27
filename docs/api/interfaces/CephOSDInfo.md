# Interface: CephOSDInfo

Defined in: [src/resources/ceph/osd-types.ts:3](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L3)

One native OSD leaf, discovered from the CRUSH tree; not a resource object per entry.

## Properties

### applyLatencyMs?

> `optional` **applyLatencyMs?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:26](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L26)

Native apply latency, milliseconds.

***

### commitLatencyMs?

> `optional` **commitLatencyMs?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:24](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L24)

Native commit latency, milliseconds.

***

### crushWeight?

> `optional` **crushWeight?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:10](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L10)

Native CRUSH weight.

***

### dbDevice?

> `optional` **dbDevice?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L16)

Native block.db device node, when available.

***

### device?

> `optional` **device?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:14](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L14)

Native BlueStore data device node, when available.

***

### deviceClass?

> `optional` **deviceClass?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:13](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L13)

Native device class.

***

### host?

> `optional` **host?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:6](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L6)

Native host bucket association, if available.

***

### id

> **id**: `number`

Defined in: [src/resources/ceph/osd-types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L4)

Native numeric OSD identity.

***

### in?

> `optional` **in?**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:9](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L9)

Native OSD in/out evidence.

***

### name

> **name**: `string`

Defined in: [src/resources/ceph/osd-types.ts:5](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L5)

Native OSD name.

***

### percentUsed?

> `optional` **percentUsed?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:22](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L22)

Native utilization percentage; not calculated by the SDK.

***

### placementGroups?

> `optional` **placementGroups?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:28](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L28)

Native PG count.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L29)

Complete native OSD leaf.

***

### reweight?

> `optional` **reweight?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:11](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L11)

Native OSD reweight; no unverified mutation API is invented.

***

### status?

> `optional` **status?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:8](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L8)

Native up/down or future status string.

***

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L20)

Source-reported total bytes.

***

### usedBytes?

> `optional` **usedBytes?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:21](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L21)

Source-reported used bytes.

***

### walDevice?

> `optional` **walDevice?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:18](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L18)

Native block.wal device node, when available.
