# Interface: CephMetrics

Defined in: [src/resources/ceph/types.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L22)

Current Ceph metrics. Rates are native instantaneous observations, never SDK-calculated history.

## Properties

### degradedObjects?

> `optional` **degradedObjects?**: `number`

Defined in: [src/resources/ceph/types.ts:34](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L34)

Native degraded object count.

---

### misplacedObjects?

> `optional` **misplacedObjects?**: `number`

Defined in: [src/resources/ceph/types.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L35)

Native misplaced object count.

---

### readBytesPerSecond?

> `optional` **readBytesPerSecond?**: `number`

Defined in: [src/resources/ceph/types.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L27)

Native read bytes per second.

---

### readOperationsPerSecond?

> `optional` **readOperationsPerSecond?**: `number`

Defined in: [src/resources/ceph/types.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L23)

Native read operations per second.

---

### recoveryBytesPerSecond?

> `optional` **recoveryBytesPerSecond?**: `number`

Defined in: [src/resources/ceph/types.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L30)

Native recovery bytes per second.

---

### recoveryObjectsPerSecond?

> `optional` **recoveryObjectsPerSecond?**: `number`

Defined in: [src/resources/ceph/types.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L32)

Native recovery objects per second.

---

### unfoundObjects?

> `optional` **unfoundObjects?**: `number`

Defined in: [src/resources/ceph/types.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L36)

Native unfound object count.

---

### writeBytesPerSecond?

> `optional` **writeBytesPerSecond?**: `number`

Defined in: [src/resources/ceph/types.ts:28](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L28)

Native write bytes per second.

---

### writeOperationsPerSecond?

> `optional` **writeOperationsPerSecond?**: `number`

Defined in: [src/resources/ceph/types.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L25)

Native write operations per second.
