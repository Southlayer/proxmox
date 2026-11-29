# Interface: FleetOptions

Defined in: [src/resources/fleet/types.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L17)

Read filters and partial-failure policy, independent of infrastructure authorization.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Extended by

- [`EventWatchOptions`](../events/interfaces/EventWatchOptions.md)

## Properties

### clusters?

> `optional` **clusters?**: readonly `string`[]

Defined in: [src/resources/fleet/types.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L18)

Exact cluster IDs.

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/fleet/types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L21)

Required application labels.

***

### location?

> `optional` **location?**: `string`

Defined in: [src/resources/fleet/types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L20)

Exact location.

***

### region?

> `optional` **region?**: `string`

Defined in: [src/resources/fleet/types.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L19)

Exact region; clusters without metadata do not match.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### strict?

> `optional` **strict?**: `boolean`

Defined in: [src/resources/fleet/types.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L22)

Throw a safe aggregate error if any selected cluster fails.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/resources/fleet/types.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L23)

Whole operation deadline in milliseconds.
