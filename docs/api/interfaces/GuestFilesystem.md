# Interface: GuestFilesystem

Defined in: [src/resources/guest-agent/types.ts:67](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L67)

Filesystem utilization in native bytes, where reported.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### mountpoint

> **mountpoint**: `string`

Defined in: [src/resources/guest-agent/types.ts:71](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L71)

Guest mountpoint.

---

### name

> **name**: `string`

Defined in: [src/resources/guest-agent/types.ts:69](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L69)

Guest filesystem name.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)

---

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/resources/guest-agent/types.ts:77](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L77)

Total bytes, if available.

---

### type

> **type**: `string`

Defined in: [src/resources/guest-agent/types.ts:73](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L73)

Filesystem type.

---

### usedBytes?

> `optional` **usedBytes?**: `number`

Defined in: [src/resources/guest-agent/types.ts:75](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L75)

Used bytes, if available.
