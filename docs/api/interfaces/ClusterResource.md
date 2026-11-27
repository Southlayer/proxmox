# Interface: ClusterResource

Defined in: [src/resources/cluster/types.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L32)

Native cluster resource. Optional utilization depends on type, permissions and node availability.

## Properties

### cpu?

> `optional` **cpu?**: `number`

Defined in: [src/resources/cluster/types.ts:46](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L46)

CPU utilization ratio, not percent.

---

### id

> **id**: `string`

Defined in: [src/resources/cluster/types.ts:34](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L34)

Native resource identifier.

---

### maxmem?

> `optional` **maxmem?**: `number`

Defined in: [src/resources/cluster/types.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L50)

Available memory in bytes.

---

### mem?

> `optional` **mem?**: `number`

Defined in: [src/resources/cluster/types.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L48)

Used memory in bytes.

---

### name?

> `optional` **name?**: `string`

Defined in: [src/resources/cluster/types.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L40)

Resource name, if supplied.

---

### node?

> `optional` **node?**: `string`

Defined in: [src/resources/cluster/types.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L42)

Current node, if supplied; migration can make this stale.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/cluster/types.ts:54](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L54)

Additional native fields are preserved as unknown.

---

### status?

> `optional` **status?**: `string`

Defined in: [src/resources/cluster/types.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L38)

Current native status.

---

### type

> **type**: `string`

Defined in: [src/resources/cluster/types.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L36)

Native resource type; future types are retained.

---

### uptime?

> `optional` **uptime?**: `number`

Defined in: [src/resources/cluster/types.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L52)

Uptime in seconds.

---

### vmid?

> `optional` **vmid?**: `number`

Defined in: [src/resources/cluster/types.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cluster/types.ts#L44)

Guest ID for QEMU/LXC.
