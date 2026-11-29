# Function: configurationPlan()

> **configurationPlan**(`binding`, `identity`, `observed`, `desired`, `remove?`): [`ConfigurationPlan`](../classes/ConfigurationPlan.md)

Defined in: [src/resources/declarative/index.ts:158](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/index.ts#L158)

Builds a read-only plan requiring a real digest; no fallback to unprotected writes.

## Parameters

### binding

`object`

### identity

`string`

### observed

`Readonly`\<`Record`\<`string`, `unknown`\>\>

### desired

[`NativeConfiguration`](../type-aliases/NativeConfiguration.md)

### remove?

readonly `string`[] = `[]`

## Returns

[`ConfigurationPlan`](../classes/ConfigurationPlan.md)
