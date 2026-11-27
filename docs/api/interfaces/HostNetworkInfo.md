# Interface: HostNetworkInfo

Defined in: [src/resources/nodes/network-types.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L79)

Native host interface discovery/configuration record.

## Properties

### active?

> `optional` **active?**: `boolean`

Defined in: [src/resources/nodes/network-types.ts:89](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L89)

Runtime active indication, if reported.

---

### address?

> `optional` **address?**: `string`

Defined in: [src/resources/nodes/network-types.ts:93](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L93)

Configured IPv4 address.

---

### address6?

> `optional` **address6?**: `string`

Defined in: [src/resources/nodes/network-types.ts:95](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L95)

Configured IPv6 address.

---

### iface?

> `optional` **iface?**: `string`

Defined in: [src/resources/nodes/network-types.ts:81](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L81)

Interface name if reported; per-interface GET does not always include it.

---

### method?

> `optional` **method?**: `string`

Defined in: [src/resources/nodes/network-types.ts:85](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L85)

IPv4 configuration method, if reported.

---

### method6?

> `optional` **method6?**: `string`

Defined in: [src/resources/nodes/network-types.ts:87](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L87)

IPv6 configuration method, if reported.

---

### mtu?

> `optional` **mtu?**: `number`

Defined in: [src/resources/nodes/network-types.ts:91](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L91)

Native MTU, if reported.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/nodes/network-types.ts:97](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L97)

All native fields, including pending/native family details.

---

### type

> **type**: `string`

Defined in: [src/resources/nodes/network-types.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network-types.ts#L83)

Native kind, preserving future discovery-only types.
