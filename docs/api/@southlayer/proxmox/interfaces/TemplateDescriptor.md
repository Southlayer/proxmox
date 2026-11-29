# Interface: TemplateDescriptor

Defined in: [src/resources/storage/catalog.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L10)

Native compute template identity, distinct from an LXC archive or ISO.

## Properties

### name?

> `optional` **name?**: `string`

Defined in: [src/resources/storage/catalog.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L14)

Native display name when available.

***

### node

> **node**: `string`

Defined in: [src/resources/storage/catalog.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L13)

Last observed native node, which may become stale after migration.

***

### template

> **template**: `true`

Defined in: [src/resources/storage/catalog.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L15)

Native template flag, not inferred from a name.

***

### type

> **type**: `"qemu"` \| `"lxc"`

Defined in: [src/resources/storage/catalog.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L11)

Native guest family.

***

### vmid

> **vmid**: `number`

Defined in: [src/resources/storage/catalog.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L12)

Cluster-local VMID; Fleet results supply the outer cluster identity.
