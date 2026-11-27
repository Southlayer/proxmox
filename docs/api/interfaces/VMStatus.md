# Interface: VMStatus

Defined in: [src/resources/qemu/types.ts:104](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L104)

Node-scoped VM status/discovery fields; optional utilization depends on request/state.

## Properties

### cpu?

> `optional` **cpu?**: `number`

Defined in: [src/resources/qemu/types.ts:114](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L114)

CPU utilization ratio.

---

### maxmem?

> `optional` **maxmem?**: `number`

Defined in: [src/resources/qemu/types.ts:118](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L118)

Maximum memory in bytes.

---

### mem?

> `optional` **mem?**: `number`

Defined in: [src/resources/qemu/types.ts:116](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L116)

Used memory in bytes.

---

### name?

> `optional` **name?**: `string`

Defined in: [src/resources/qemu/types.ts:110](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L110)

Guest name.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/qemu/types.ts:122](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L122)

Additional native fields, without unverified normalization.

---

### status

> **status**: `string`

Defined in: [src/resources/qemu/types.ts:108](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L108)

Native status; unknown future values are retained.

---

### template?

> `optional` **template?**: `boolean`

Defined in: [src/resources/qemu/types.ts:112](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L112)

Native template flag.

---

### uptime?

> `optional` **uptime?**: `number`

Defined in: [src/resources/qemu/types.ts:120](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L120)

Uptime in seconds.

---

### vmid

> **vmid**: `number`

Defined in: [src/resources/qemu/types.ts:106](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L106)

VM identifier.
