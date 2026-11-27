# Interface: NetworkInterfaceConfig

Defined in: [src/resources/qemu/device-types.ts:66](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L66)

Typed complete NIC configuration. Updating replaces the compound field rather than merging remote state.

## Properties

### bridge?

> `optional` **bridge?**: `string`

Defined in: [src/resources/qemu/device-types.ts:70](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L70)

Host bridge/VNet; omission uses native user-mode networking.

---

### firewall?

> `optional` **firewall?**: `boolean`

Defined in: [src/resources/qemu/device-types.ts:76](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L76)

Per-interface firewall flag; does not enable the cluster firewall.

---

### linkDown?

> `optional` **linkDown?**: `boolean`

Defined in: [src/resources/qemu/device-types.ts:84](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L84)

Virtually disconnect the interface.

---

### mac?

> `optional` **mac?**: `string`

Defined in: [src/resources/qemu/device-types.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L72)

Unique MAC address; omission requests upstream generation.

---

### model

> **model**: [`NetworkModel`](../type-aliases/NetworkModel.md)

Defined in: [src/resources/qemu/device-types.ts:68](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L68)

Guest NIC model.

---

### mtu?

> `optional` **mtu?**: `number`

Defined in: [src/resources/qemu/device-types.ts:80](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L80)

VirtIO-only MTU, 1–65520; 1 uses bridge MTU.

---

### queues?

> `optional` **queues?**: `number`

Defined in: [src/resources/qemu/device-types.ts:82](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L82)

Packet queues, 0–64.

---

### rate?

> `optional` **rate?**: `number`

Defined in: [src/resources/qemu/device-types.ts:78](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L78)

Rate in megabytes per second (native schema wording), not megabits.

---

### tag?

> `optional` **tag?**: `number`

Defined in: [src/resources/qemu/device-types.ts:74](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/device-types.ts#L74)

VLAN ID, 1–4094.
