# Interface: CloudInitPendingChange

Defined in: [src/resources/cloud-init/resource.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/resource.ts#L36)

Native image comparison entry; absence of value/pending is preserved.

## Properties

### delete?

> `optional` **delete?**: `number`

Defined in: [src/resources/cloud-init/resource.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/resource.ts#L44)

Native pending deletion marker when present, zero or one.

---

### key

> **key**: `string`

Defined in: [src/resources/cloud-init/resource.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/resource.ts#L38)

Native Cloud-Init field name.

---

### pending?

> `optional` **pending?**: `unknown`

Defined in: [src/resources/cloud-init/resource.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/resource.ts#L42)

Pending value for next image generation.

---

### value?

> `optional` **value?**: `unknown`

Defined in: [src/resources/cloud-init/resource.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/resource.ts#L40)

Value used for the current image; native representation can vary.
