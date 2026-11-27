# Interface: IPAMAllocation

Defined in: [src/resources/sdn/ipam.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L48)

Allocation evidence from the built-in PVE IPAM status endpoint.

## Properties

### ip

> **ip**: `string`

Defined in: [src/resources/sdn/ipam.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L50)

Assigned IP address.

---

### mac?

> `optional` **mac?**: `string`

Defined in: [src/resources/sdn/ipam.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L58)

Associated MAC address, if reported.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/sdn/ipam.ts:62](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L62)

Complete native allocation evidence, not a locally computed reservation.

---

### subnet

> **subnet**: `string`

Defined in: [src/resources/sdn/ipam.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L56)

Native subnet CIDR.

---

### vmid?

> `optional` **vmid?**: `number`

Defined in: [src/resources/sdn/ipam.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L60)

Associated VMID, if reported.

---

### vnet

> **vnet**: `string`

Defined in: [src/resources/sdn/ipam.ts:54](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L54)

Native VNet identifier.

---

### zone

> **zone**: `string`

Defined in: [src/resources/sdn/ipam.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L52)

Native zone identifier.
