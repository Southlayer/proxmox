# Interface: HostNetworkConfiguration

Defined in: [src/resources/nodes/network-types.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L14)

Explicit host network configuration; can disconnect management access when applied.

## Properties

### autostart?

> `optional` **autostart?**: `boolean`

Defined in: [src/resources/nodes/network-types.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L30)

Start on node boot, not an immediate reload.

---

### bond\_mode?

> `optional` **bond\_mode?**: `"balance-rr"` \| `"active-backup"` \| `"balance-xor"` \| `"broadcast"` \| `"802.3ad"` \| `"balance-tlb"` \| `"balance-alb"` \| `"balance-slb"` \| `"lacp-balance-slb"` \| `"lacp-balance-tcp"`

Defined in: [src/resources/nodes/network-types.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L44)

Native Linux/OVS bond mode.

---

### bond\_xmit\_hash\_policy?

> `optional` **bond\_xmit\_hash\_policy?**: `"layer2"` \| `"layer2+3"` \| `"layer3+4"`

Defined in: [src/resources/nodes/network-types.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L58)

Native transmit hashing mode.

---

### bond-primary?

> `optional` **bond-primary?**: `string`

Defined in: [src/resources/nodes/network-types.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L56)

Primary bond interface.

---

### bridge\_ports?

> `optional` **bridge\_ports?**: readonly `string`[]

Defined in: [src/resources/nodes/network-types.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L36)

Linux bridge member interfaces.

---

### bridge\_vids?

> `optional` **bridge\_vids?**: `string`

Defined in: [src/resources/nodes/network-types.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L40)

Native VLAN ranges, e.g. 2 4 100-200.

---

### bridge\_vlan\_aware?

> `optional` **bridge\_vlan\_aware?**: `boolean`

Defined in: [src/resources/nodes/network-types.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L38)

Linux bridge VLAN awareness.

---

### cidr?

> `optional` **cidr?**: `string`

Defined in: [src/resources/nodes/network-types.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L20)

IPv4 host address and prefix.

---

### cidr6?

> `optional` **cidr6?**: `string`

Defined in: [src/resources/nodes/network-types.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L22)

IPv6 host address and prefix.

---

### comments?

> `optional` **comments?**: `string`

Defined in: [src/resources/nodes/network-types.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L32)

IPv4/native comments.

---

### comments6?

> `optional` **comments6?**: `string`

Defined in: [src/resources/nodes/network-types.ts:34](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L34)

IPv6/native comments.

---

### gateway?

> `optional` **gateway?**: `string`

Defined in: [src/resources/nodes/network-types.ts:24](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L24)

Explicit default IPv4 gateway.

---

### gateway6?

> `optional` **gateway6?**: `string`

Defined in: [src/resources/nodes/network-types.ts:26](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L26)

Explicit default IPv6 gateway.

---

### iface

> **iface**: `string`

Defined in: [src/resources/nodes/network-types.ts:16](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L16)

Native interface name, maximum 15 characters.

---

### ip-forward?

> `optional` **ip-forward?**: `boolean`

Defined in: [src/resources/nodes/network-types.ts:76](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L76)

Explicit IPv4 forwarding; never enabled implicitly.

---

### mtu?

> `optional` **mtu?**: `number`

Defined in: [src/resources/nodes/network-types.ts:28](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L28)

MTU in bytes, native 1280–65520.

---

### ovs\_bonds?

> `optional` **ovs\_bonds?**: readonly `string`[]

Defined in: [src/resources/nodes/network-types.ts:66](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L66)

OVS bond member interfaces.

---

### ovs\_bridge?

> `optional` **ovs\_bridge?**: `string`

Defined in: [src/resources/nodes/network-types.ts:68](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L68)

Existing OVS bridge for a port.

---

### ovs\_options?

> `optional` **ovs\_options?**: `string`

Defined in: [src/resources/nodes/network-types.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L72)

Native OVS options, trusted administrative input.

---

### ovs\_ports?

> `optional` **ovs\_ports?**: readonly `string`[]

Defined in: [src/resources/nodes/network-types.ts:64](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L64)

OVS bridge member interfaces.

---

### ovs\_tag?

> `optional` **ovs\_tag?**: `number`

Defined in: [src/resources/nodes/network-types.ts:70](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L70)

Explicit OVS VLAN tag.

---

### slaves?

> `optional` **slaves?**: readonly `string`[]

Defined in: [src/resources/nodes/network-types.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L42)

Linux bond member interfaces.

---

### type

> **type**: [`HostNetworkType`](../type-aliases/HostNetworkType.md)

Defined in: [src/resources/nodes/network-types.ts:18](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L18)

Native interface kind; no implicit bridge creation.

---

### vlan-id?

> `optional` **vlan-id?**: `number`

Defined in: [src/resources/nodes/network-types.ts:62](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L62)

Explicit VLAN ID, 1–4094.

---

### vlan-raw-device?

> `optional` **vlan-raw-device?**: `string`

Defined in: [src/resources/nodes/network-types.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L60)

VLAN parent interface.

---

### vrf?

> `optional` **vrf?**: `string`

Defined in: [src/resources/nodes/network-types.ts:74](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L74)

Native VRF master interface.
