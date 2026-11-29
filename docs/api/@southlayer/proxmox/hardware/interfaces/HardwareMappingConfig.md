# Interface: HardwareMappingConfig

Defined in: [src/resources/hardware/index.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L15)

Native logical hardware mapping definitions.

## Properties

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/hardware/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L17)

Mapping description.

***

### live-migration-capable?

> `optional` **live-migration-capable?**: `boolean`

Defined in: [src/resources/hardware/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L19)

PCI-only native live migration capability declaration, not a compatibility guarantee.

***

### map?

> `optional` **map?**: readonly `string`[]

Defined in: [src/resources/hardware/index.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L16)

Native per-node compounds encoded as repeated map keys.

***

### mdev?

> `optional` **mdev?**: `boolean`

Defined in: [src/resources/hardware/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L18)

PCI-only mediated capability flag, not host setup.
