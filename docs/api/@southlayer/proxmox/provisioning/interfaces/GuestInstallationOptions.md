# Interface: GuestInstallationOptions

Defined in: [src/resources/provisioning/recipes.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L24)

Explicit sensitive-output handling separate from safe stage checkpoints.

## Properties

### executionId?

> `optional` **executionId?**: `string`

Defined in: [src/resources/provisioning/recipes.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L29)

Optional retained run identity for independently verified continuation.

***

### onResult?

> `optional` **onResult?**: (`stage`, `result`) => `void` \| `Promise`\<`void`\>

Defined in: [src/resources/provisioning/recipes.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L25)

Receives native output only through explicit application callback; never logged or persisted automatically.

#### Parameters

##### stage

`string`

##### result

[`GuestExecutionResult`](../../interfaces/GuestExecutionResult.md)

#### Returns

`void` \| `Promise`\<`void`\>
