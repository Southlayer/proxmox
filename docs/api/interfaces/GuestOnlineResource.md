# Interface: GuestOnlineResource

Defined in: [src/resources/guest-agent/information.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L40)

Guest hotpluggable memory block or vCPU state.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### canOffline?

> `optional` **canOffline?**: `boolean`

Defined in: [src/resources/guest-agent/information.ts:46](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L46)

Whether the guest permits taking it offline, if reported.

***

### index

> **index**: `number`

Defined in: [src/resources/guest-agent/information.ts:42](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L42)

Native physical memory block index or logical CPU identifier.

***

### online

> **online**: `boolean`

Defined in: [src/resources/guest-agent/information.ts:44](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/information.ts#L44)

Whether currently online.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)
