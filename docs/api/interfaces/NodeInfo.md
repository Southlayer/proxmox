# Interface: NodeInfo

Defined in: [src/resources/nodes/types.ts:2](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L2)

Node discovery entry. ACLs may omit utilization fields even when a node is listed.

## Properties

### cpu?

> `optional` **cpu?**: `number`

Defined in: [src/resources/nodes/types.ts:8](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L8)

CPU utilization ratio.

---

### maxcpu?

> `optional` **maxcpu?**: `number`

Defined in: [src/resources/nodes/types.ts:10](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L10)

Available logical CPUs.

---

### maxmem?

> `optional` **maxmem?**: `number`

Defined in: [src/resources/nodes/types.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L14)

Total memory in bytes.

---

### mem?

> `optional` **mem?**: `number`

Defined in: [src/resources/nodes/types.ts:12](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L12)

Used memory in bytes.

---

### node

> **node**: `string`

Defined in: [src/resources/nodes/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L4)

Cluster node name.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/nodes/types.ts:18](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L18)

Additional native fields, including optional certificate fingerprint.

---

### status

> **status**: `string`

Defined in: [src/resources/nodes/types.ts:6](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L6)

Native availability state.

---

### uptime?

> `optional` **uptime?**: `number`

Defined in: [src/resources/nodes/types.ts:16](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L16)

Uptime in seconds; may be absent for offline nodes.
