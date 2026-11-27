# Interface: GuestLoad

Defined in: [src/resources/guest-agent/statistics.ts:86](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L86)

Native load averages; Windows QGA emulates these, so they are not universal utilization percentages.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### fifteenMinutes

> **fifteenMinutes**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:92](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L92)

Native fifteen-minute load average.

---

### fiveMinutes

> **fiveMinutes**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:90](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L90)

Native five-minute load average.

---

### oneMinute

> **oneMinute**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:88](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L88)

Native one-minute load average.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)
