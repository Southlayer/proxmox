# Interface: HardwareMappingConfig

Defined in: src/resources/hardware/index.ts:15

Native logical hardware mapping definitions.

## Properties

### description?

> `optional` **description?**: `string`

Defined in: src/resources/hardware/index.ts:17

Mapping description.

***

### live-migration-capable?

> `optional` **live-migration-capable?**: `boolean`

Defined in: src/resources/hardware/index.ts:19

PCI-only native live migration capability declaration, not a compatibility guarantee.

***

### map?

> `optional` **map?**: readonly `string`[]

Defined in: src/resources/hardware/index.ts:16

Native per-node compounds encoded as repeated map keys.

***

### mdev?

> `optional` **mdev?**: `boolean`

Defined in: src/resources/hardware/index.ts:18

PCI-only mediated capability flag, not host setup.
