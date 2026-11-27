# Interface: GuestTimezone

Defined in: [src/resources/guest-agent/information.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/information.ts#L22)

Guest timezone with UTC offset in seconds.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### offset

> **offset**: `number`

Defined in: [src/resources/guest-agent/information.ts:26](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/information.ts#L26)

UTC offset in seconds.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)

---

### zone?

> `optional` **zone?**: `string`

Defined in: [src/resources/guest-agent/information.ts:24](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/information.ts#L24)

Native timezone name, if available.
