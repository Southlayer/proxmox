# Interface: NodeStatus

Defined in: [src/resources/nodes/types.ts:43](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L43)

Node status with native units; additional data remains accessible through raw.

## Properties

### cpu

> **cpu**: `number`

Defined in: [src/resources/nodes/types.ts:49](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L49)

CPU utilization ratio; not a percent.

---

### cpuinfo

> **cpuinfo**: [`CpuInfo`](CpuInfo.md)

Defined in: [src/resources/nodes/types.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L51)

Physical CPU information.

---

### idle

> **idle**: `number`

Defined in: [src/resources/nodes/types.ts:47](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L47)

Summed idle time across cores, in seconds.

---

### memory

> **memory**: [`NodeMemory`](NodeMemory.md)

Defined in: [src/resources/nodes/types.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L53)

Host memory, in bytes.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/nodes/types.ts:55](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L55)

Native kernel, boot, rootfs, load, swap and other fields without invented defaults.

---

### uptime

> **uptime**: `number`

Defined in: [src/resources/nodes/types.ts:45](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/types.ts#L45)

Host uptime in seconds, including suspend time.
