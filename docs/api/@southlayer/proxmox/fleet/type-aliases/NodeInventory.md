# Type Alias: NodeInventory\<T\>

> **NodeInventory**\<`T`\> = `object` & (\{ `available`: `true`; `value`: `T`; \} \| \{ `available`: `false`; `code`: `string`; \})

Defined in: [src/resources/fleet/inventory.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L6)

Explicit per-node partial inventory observation; absence never implies an empty successful inventory.

## Type Parameters

### T

`T`

## Type Declaration

### node

> **node**: `string`

Native node identity, additionally qualified by the outer Fleet observation.
