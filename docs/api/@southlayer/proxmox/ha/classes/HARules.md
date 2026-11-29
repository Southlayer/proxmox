# Class: HARules

Defined in: [src/resources/ha/index.ts:183](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L183)

Native HA rules; deliberately separate from deprecated HA groups.

## Methods

### create()

> **create**(`rule`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/index.ts:194](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L194)

Creates affinity policy explicitly; requires Sys.Console on /.

#### Parameters

##### rule

`string`

##### config

[`HARule`](../type-aliases/HARule.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/ha/index.ts:187](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L187)

Lists rules; native server rejects use until legacy groups are migrated.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
