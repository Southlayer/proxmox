# Interface: CephTopologyNode

Defined in: [src/resources/ceph/osd-types.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osd-types.ts#L32)

Native CRUSH bucket/OSD topology fields, validated without duplicating the entire remote tree.

## Indexable

> \[`field`: `string`\]: `unknown`

Future native properties remain available without pretending to know their shape.

## Properties

### children?

> `readonly` `optional` **children?**: readonly `CephTopologyNode`[]

Defined in: [src/resources/ceph/osd-types.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osd-types.ts#L41)

Validated child topology entries; no children are invented for leaves.

***

### id?

> `readonly` `optional` **id?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osd-types.ts#L33)

Native bucket ID (negative) or OSD ID (nonnegative), absent on the synthetic root.

***

### leaf?

> `readonly` `optional` **leaf?**: `boolean` \| `0` \| `1`

Defined in: [src/resources/ceph/osd-types.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osd-types.ts#L39)

Native leaf flag; wire booleans and numeric 0/1 are preserved.

***

### name?

> `readonly` `optional` **name?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osd-types.ts#L35)

Native bucket/OSD name, absent on the synthetic root.

***

### type?

> `readonly` `optional` **type?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osd-types.ts#L37)

Native topology type such as root, host or osd.
