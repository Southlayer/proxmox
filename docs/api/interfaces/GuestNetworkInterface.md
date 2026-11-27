# Interface: GuestNetworkInterface

Defined in: [src/resources/guest-agent/types.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L58)

One reported guest interface, not a host bridge configuration.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### addresses?

> `optional` **addresses?**: readonly [`GuestIPAddress`](GuestIPAddress.md)[]

Defined in: [src/resources/guest-agent/types.ts:64](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L64)

Reported addresses; absence remains undefined.

---

### mac?

> `optional` **mac?**: `string`

Defined in: [src/resources/guest-agent/types.ts:62](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L62)

MAC address, when reported.

---

### name

> **name**: `string`

Defined in: [src/resources/guest-agent/types.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L60)

Guest device name.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)
