# Function: projectPendingConfiguration()

> **projectPendingConfiguration**(`base`, `pending`): `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/declarative/views.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L36)

Projects verified pending changes over current values; pending deletes are absence, never zero.

## Parameters

### base

`Readonly`\<`Record`\<`string`, `unknown`\>\>

### pending

readonly [`PendingConfigurationValue`](../interfaces/PendingConfigurationValue.md)[]

## Returns

`Readonly`\<`Record`\<`string`, `unknown`\>\>
