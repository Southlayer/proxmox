# Interface: EventWatchOptions

Defined in: [src/resources/events/index.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L28)

Explicit bounded subscription controls.

## Extends

- [`FleetOptions`](../../interfaces/FleetOptions.md)

## Properties

### clusters?

> `optional` **clusters?**: readonly `string`[]

Defined in: [src/resources/fleet/types.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L18)

Exact cluster IDs.

#### Inherited from

[`FleetOptions`](../../interfaces/FleetOptions.md).[`clusters`](../../interfaces/FleetOptions.md#clusters)

***

### interval?

> `optional` **interval?**: `number`

Defined in: [src/resources/events/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L29)

Poll interval milliseconds, minimum 10; default 2000.

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/fleet/types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L21)

Required application labels.

#### Inherited from

[`FleetOptions`](../../interfaces/FleetOptions.md).[`labels`](../../interfaces/FleetOptions.md#labels)

***

### location?

> `optional` **location?**: `string`

Defined in: [src/resources/fleet/types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L20)

Exact location.

#### Inherited from

[`FleetOptions`](../../interfaces/FleetOptions.md).[`location`](../../interfaces/FleetOptions.md#location)

***

### region?

> `optional` **region?**: `string`

Defined in: [src/resources/fleet/types.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L19)

Exact region; clusters without metadata do not match.

#### Inherited from

[`FleetOptions`](../../interfaces/FleetOptions.md).[`region`](../../interfaces/FleetOptions.md#region)

***

### resources?

> `optional` **resources?**: readonly `string`[]

Defined in: [src/resources/events/index.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L31)

Native categories to compare, default all observed categories.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/events/index.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L30)

Local cancellation only.

#### Overrides

[`FleetOptions`](../../interfaces/FleetOptions.md).[`signal`](../../interfaces/FleetOptions.md#signal)

***

### strict?

> `optional` **strict?**: `boolean`

Defined in: [src/resources/fleet/types.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L22)

Throw a safe aggregate error if any selected cluster fails.

#### Inherited from

[`FleetOptions`](../../interfaces/FleetOptions.md).[`strict`](../../interfaces/FleetOptions.md#strict)

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/resources/fleet/types.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L23)

Whole operation deadline in milliseconds.

#### Inherited from

[`FleetOptions`](../../interfaces/FleetOptions.md).[`timeoutMs`](../../interfaces/FleetOptions.md#timeoutms)
