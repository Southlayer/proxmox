# Class: HARules

Defined in: [src/resources/ha/rules.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/rules.ts#L31)

Native HA rules; deliberately separate from deprecated HA groups.

## Methods

### configure()

> **configure**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/rules.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/rules.ts#L43)

Updates native rule fields; disable=false removes the stored disable key to match native update semantics.

#### Parameters

##### id

`string`

##### config

###### affinity?

`"negative"` \| `"positive"`

Positive or negative affinity.

###### comment?

`string`

Description.

###### disable?

`boolean`

Disable/enable native policy.

###### nodes?

`string`

Native node/priority list for node-affinity rules.

###### resources?

`string`

Native comma-separated HA IDs.

###### strict?

`boolean`

Strict node placement.

##### options?

[`HAWriteOptions`](../ha/interfaces/HAWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### create()

> **create**(`rule`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/rules.ts:96](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/rules.ts#L96)

Creates affinity policy explicitly; requires Sys.Console on /.

#### Parameters

##### rule

`string`

##### config

[`HARule`](../type-aliases/HARule.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`id`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/rules.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/rules.ts#L81)

Deletes a native rule without deleting or migrating its resources automatically in the SDK.

#### Parameters

##### id

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`id`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ha/rules.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/rules.ts#L33)

Reads a native affinity rule and its feasibility evidence/digest.

#### Parameters

##### id

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/ha/rules.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/rules.ts#L89)

Lists rules; native server rejects use until legacy groups are migrated.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
