# Class: FleetMetrics

Defined in: [src/resources/fleet/metrics.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L111)

Fleet metrics retain native resource identity, epochs and component timestamps.

## Constructors

### Constructor

> **new FleetMetrics**(`fleet`): `FleetMetrics`

Defined in: [src/resources/fleet/metrics.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L113)

Captures an inert registry without polling.

#### Parameters

##### fleet

[`ProxmoxFleet`](ProxmoxFleet.md)

#### Returns

`FleetMetrics`

## Methods

### current()

> **current**(`options?`): `Promise`\<\{ `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>[]; `complete`: `boolean`; `counts`: \{ `lxc`: `number` \| `undefined`; `qemu`: `number` \| `undefined`; `templates`: `number` \| `undefined`; \}; `guestEvidenceComplete`: `boolean`; `guests`: `object`[]; `provenance`: `"ACL-filtered-native-host-and-guest-observations"`; `regions`: `object`[]; `snapshot`: \{ `nodes`: `object`[]; `warnings`: `string`[]; \}; `totals`: [`CapacityTotals`](../../capacity/interfaces/CapacityTotals.md); \}\>

Defined in: [src/resources/fleet/metrics.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L115)

Reuses capacity discovery; guest-start counters stay per resource and are never summed across unrelated epochs.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<\{ `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>[]; `complete`: `boolean`; `counts`: \{ `lxc`: `number` \| `undefined`; `qemu`: `number` \| `undefined`; `templates`: `number` \| `undefined`; \}; `guestEvidenceComplete`: `boolean`; `guests`: `object`[]; `provenance`: `"ACL-filtered-native-host-and-guest-observations"`; `regions`: `object`[]; `snapshot`: \{ `nodes`: `object`[]; `warnings`: `string`[]; \}; `totals`: [`CapacityTotals`](../../capacity/interfaces/CapacityTotals.md); \}\>

***

### history()

> **history**(`options`): `Promise`\<\{ `aligned`: [`FleetHistoryPoint`](../interfaces/FleetHistoryPoint.md)[]; `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<(\{ `available`: `true`; `code?`: `undefined`; `node`: `string`; `points`: `Readonly`\<`Record`\<`string`, ... \| ...\>\>[]; \} \| \{ `available`: `false`; `code`: `string`; `node`: `string`; `points?`: `undefined`; \})[]\>[]; `complete`: `boolean`; `series`: `object`[]; `warnings`: `string`[]; \}\>

Defined in: [src/resources/fleet/metrics.ts:176](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L176)

Collects bounded native node histories; unavailable nodes remain explicit and suppress incomplete aggregate rates.

#### Parameters

##### options

[`FleetOptions`](../../interfaces/FleetOptions.md) & [`RRDOptions`](../../interfaces/RRDOptions.md)

#### Returns

`Promise`\<\{ `aligned`: [`FleetHistoryPoint`](../interfaces/FleetHistoryPoint.md)[]; `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<(\{ `available`: `true`; `code?`: `undefined`; `node`: `string`; `points`: `Readonly`\<`Record`\<`string`, ... \| ...\>\>[]; \} \| \{ `available`: `false`; `code`: `string`; `node`: `string`; `points?`: `undefined`; \})[]\>[]; `complete`: `boolean`; `series`: `object`[]; `warnings`: `string`[]; \}\>
