# Class: HardwareMappings

Defined in: [src/resources/hardware/index.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L22)

Cluster logical hardware mappings with explicit type and native digest updates.

## Methods

### configure()

> **configure**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/hardware/index.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L70)

Updates native mapping definitions with optional optimistic digest protection.

#### Parameters

##### id

`string`

##### config

[`HardwareMappingConfig`](../interfaces/HardwareMappingConfig.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### create()

> **create**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/hardware/index.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L54)

Creates a mapping definition; requires Mapping.Modify and does not bind hardware automatically.

#### Parameters

##### id

`string`

##### config

[`HardwareMappingConfig`](../interfaces/HardwareMappingConfig.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`id`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/hardware/index.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L88)

Removes only the mapping definition; guest and host hardware are not cleaned up.

#### Parameters

##### id

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`id`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/hardware/index.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L44)

Reads a native mapping and digest; requires mapping audit/use/modify permissions.

#### Parameters

##### id

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/hardware/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/index.ts#L29)

Lists ACL-visible mappings, optionally asking native validation for a node.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
