# Interface: EventWatchOptions

Defined in: [src/resources/events/index.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L40)

Explicit bounded subscription controls.

## Extends

- [`FleetOptions`](../../interfaces/FleetOptions.md)
- [`EventDetailOptions`](EventDetailOptions.md)

## Properties

### clusters?

> `optional` **clusters?**: readonly `string`[]

Defined in: [src/resources/fleet/types.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/types.ts#L18)

Exact cluster IDs.

#### Inherited from

[`FleetOptions`](../../interfaces/FleetOptions.md).[`clusters`](../../interfaces/FleetOptions.md#clusters)

***

### details?

> `optional` **details?**: readonly [`EventDetail`](../type-aliases/EventDetail.md)[]

Defined in: [src/resources/events/sources.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L35)

Optional native source families; default aggregate lifecycle only.

#### Inherited from

[`EventDetailOptions`](EventDetailOptions.md).[`details`](EventDetailOptions.md#details)

***

### interval?

> `optional` **interval?**: `number`

Defined in: [src/resources/events/index.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L41)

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

### maxGuestReads?

> `optional` **maxGuestReads?**: `number`

Defined in: [src/resources/events/sources.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L36)

Bound per-guest config/readiness reads, default 1000, maximum 10000.

#### Inherited from

[`EventDetailOptions`](EventDetailOptions.md).[`maxGuestReads`](EventDetailOptions.md#maxguestreads)

***

### placements?

> `optional` **placements?**: readonly `object`[]

Defined in: [src/resources/events/sources.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L37)

Explicit placement queries; no scheduling or reservation is performed.

#### Inherited from

[`EventDetailOptions`](EventDetailOptions.md).[`placements`](EventDetailOptions.md#placements)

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

Defined in: [src/resources/events/index.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L43)

Native categories to compare, default all observed categories.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/events/index.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L42)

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
