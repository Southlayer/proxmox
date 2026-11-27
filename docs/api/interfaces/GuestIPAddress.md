# Interface: GuestIPAddress

Defined in: [src/resources/guest-agent/types.ts:49](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L49)

Guest network address, with native family and prefix.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### address

> **address**: `string`

Defined in: [src/resources/guest-agent/types.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L53)

Guest IP address.

---

### family

> **family**: `string`

Defined in: [src/resources/guest-agent/types.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L51)

IPv4 or IPv6 as reported by QGA.

---

### prefix

> **prefix**: `number`

Defined in: [src/resources/guest-agent/types.ts:55](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L55)

Native network prefix length.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)
