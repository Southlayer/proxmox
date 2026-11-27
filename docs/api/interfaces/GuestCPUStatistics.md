# Interface: GuestCPUStatistics

Defined in: [src/resources/guest-agent/statistics.ts:11](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L11)

Native cumulative CPU counters in milliseconds; no utilization percentages are derived.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### cpu?

> `optional` **cpu?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L15)

Linux guest CPU index, if this is a Linux statistics record.

---

### guestMs?

> `optional` **guestMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L33)

Cumulative nested guest milliseconds.

---

### guestNiceMs?

> `optional` **guestNiceMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L35)

Cumulative nice nested guest milliseconds.

---

### idleMs?

> `optional` **idleMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L23)

Cumulative idle milliseconds.

---

### ioWaitMs?

> `optional` **ioWaitMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L25)

Cumulative I/O wait milliseconds, when available.

---

### irqMs?

> `optional` **irqMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L27)

Cumulative interrupt milliseconds.

---

### niceMs?

> `optional` **niceMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L19)

Cumulative nice-user milliseconds.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)

---

### softIrqMs?

> `optional` **softIrqMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L29)

Cumulative software-interrupt milliseconds.

---

### stealMs?

> `optional` **stealMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L31)

Cumulative stolen milliseconds.

---

### systemMs?

> `optional` **systemMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L21)

Cumulative kernel milliseconds.

---

### type

> **type**: `string`

Defined in: [src/resources/guest-agent/statistics.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L13)

Native OS discriminator; future types remain available through raw.

---

### userMs?

> `optional` **userMs?**: `number`

Defined in: [src/resources/guest-agent/statistics.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/statistics.ts#L17)

Cumulative user milliseconds.
