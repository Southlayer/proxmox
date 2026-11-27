# Interface: GuestDisk

Defined in: [src/resources/guest-agent/information.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L29)

Guest-visible disk metadata; not a Proxmox storage volume.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### alias?

> `optional` **alias?**: `string`

Defined in: [src/resources/guest-agent/information.ts:37](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L37)

Guest device alias, if reported.

***

### dependencies?

> `optional` **dependencies?**: readonly `string`[]

Defined in: [src/resources/guest-agent/information.ts:35](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L35)

Native dependency names when available.

***

### name

> **name**: `string`

Defined in: [src/resources/guest-agent/information.ts:31](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L31)

Guest device name.

***

### partition

> **partition**: `boolean`

Defined in: [src/resources/guest-agent/information.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L33)

Whether this is a partition.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)
