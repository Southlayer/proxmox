# Function: applyConfigurationPlan()

> **applyConfigurationPlan**\<`T`\>(`binding`, `identity`, `plan`, `read`, `write`, `options?`): `Promise`\<`T`\>

Defined in: [src/resources/declarative/index.ts:233](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L233)

Checks identity and stale digest before dispatch; native digest closes the subsequent read/write race.

## Type Parameters

### T

`T`

## Parameters

### binding

`object`

### identity

`string`

### plan

[`ConfigurationPlan`](../classes/ConfigurationPlan.md)

### read

(`options`) => `Promise`\<`Readonly`\<`Record`\<`string`, `unknown`\>\>\>

### write

(`config`, `digest`, `remove`, `options`) => `Promise`\<`T`\>

### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

## Returns

`Promise`\<`T`\>
