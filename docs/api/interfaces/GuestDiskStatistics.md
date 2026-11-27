# Interface: GuestDiskStatistics

Defined in: [src/resources/guest-agent/statistics.ts:75](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L75)

Guest disk statistics, independent of Proxmox storage allocation.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### counters

> **counters**: `Readonly`\<[`GuestDiskCounters`](GuestDiskCounters.md)\>

Defined in: [src/resources/guest-agent/statistics.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L83)

Supported counters; absence remains undefined.

---

### major

> **major**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L79)

Native device major number.

---

### minor

> **minor**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:81](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L81)

Native device minor number.

---

### name

> **name**: `string`

Defined in: [src/resources/guest-agent/statistics.ts:77](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L77)

Guest device name.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)
