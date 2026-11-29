# Function: applyConfigurationDetailed()

> **applyConfigurationDetailed**\<`T`\>(`plan`, `apply`): `Promise`\<[`ConfigurationApplication`](../interfaces/ConfigurationApplication.md)\<`T`\>\>

Defined in: [src/resources/declarative/application.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/application.ts#L17)

Reports partial/unknown native submission safely while preserving the legacy apply() return contract.

## Type Parameters

### T

`T`

## Parameters

### plan

[`ConfigurationPlan`](../classes/ConfigurationPlan.md)

### apply

() => `Promise`\<`T`\>

## Returns

`Promise`\<[`ConfigurationApplication`](../interfaces/ConfigurationApplication.md)\<`T`\>\>
