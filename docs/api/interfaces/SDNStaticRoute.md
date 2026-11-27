# Interface: SDNStaticRoute

Defined in: [src/resources/sdn/zone-types.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zone-types.ts#L19)

Explicit route installed only in a Simple zone's dedicated VRF.

## Properties

### distance?

> `optional` **distance?**: `number`

Defined in: [src/resources/sdn/zone-types.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zone-types.ts#L27)

Native administrative distance, 1–255.

---

### iface?

> `optional` **iface?**: `string`

Defined in: [src/resources/sdn/zone-types.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zone-types.ts#L25)

Explicit outgoing interface; required for link-local IPv6 next hops.

---

### prefix

> **prefix**: `string`

Defined in: [src/resources/sdn/zone-types.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zone-types.ts#L21)

Destination CIDR; default routes are supported.

---

### via?

> `optional` **via?**: `string`

Defined in: [src/resources/sdn/zone-types.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zone-types.ts#L23)

Next-hop address of matching family.
