# Interface: GuestUser

Defined in: [src/resources/guest-agent/information.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/information.ts#L13)

Logged-in guest session, not a Proxmox user account.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### domain?

> `optional` **domain?**: `string`

Defined in: [src/resources/guest-agent/information.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/information.ts#L19)

Windows domain, where reported.

---

### loginTime

> **loginTime**: `number`

Defined in: [src/resources/guest-agent/information.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/information.ts#L17)

Unix login timestamp in seconds.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)

---

### username

> **username**: `string`

Defined in: [src/resources/guest-agent/information.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/information.ts#L15)

Guest account name.
