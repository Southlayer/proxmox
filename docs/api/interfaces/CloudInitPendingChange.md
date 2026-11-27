# Interface: CloudInitPendingChange

Defined in: [src/resources/cloud-init/resource.ts:36](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L36)

Native image comparison entry; absence of value/pending is preserved.

## Properties

### delete?

> `optional` **delete?**: `number`

Defined in: [src/resources/cloud-init/resource.ts:44](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L44)

Native pending deletion marker when present, zero or one.

***

### key

> **key**: `string`

Defined in: [src/resources/cloud-init/resource.ts:38](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L38)

Native Cloud-Init field name.

***

### pending?

> `optional` **pending?**: `unknown`

Defined in: [src/resources/cloud-init/resource.ts:42](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L42)

Pending value for next image generation.

***

### value?

> `optional` **value?**: `unknown`

Defined in: [src/resources/cloud-init/resource.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L40)

Value used for the current image; native representation can vary.
