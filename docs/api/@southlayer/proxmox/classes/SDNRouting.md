# Class: SDNRouting

Defined in: src/resources/sdn/routing.ts:67

Native ordered routing configuration with explicit synchronous writes.

## Methods

### configureEntry()

> **configureEntry**(`id`, `order`, `config`, `options?`): `Promise`\<`void`\>

Defined in: src/resources/sdn/routing.ts:183

Updates only supplied native route-map entry fields.

#### Parameters

##### id

`string`

##### order

`number`

##### config

[`RoutePolicyEntry`](../interfaces/RoutePolicyEntry.md)

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### configurePrefixList()

> **configurePrefixList**(`id`, `entries`, `options?`): `Promise`\<`void`\>

Defined in: src/resources/sdn/routing.ts:124

Replaces explicit native prefix-list entries, guarded by optional digest/lock.

#### Parameters

##### id

`string`

##### entries

readonly [`PrefixPolicyEntry`](../interfaces/PrefixPolicyEntry.md)[]

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### createEntry()

> **createEntry**(`id`, `order`, `config`, `options?`): `Promise`\<`void`\>

Defined in: src/resources/sdn/routing.ts:156

Creates an ordered native route-map entry, implicitly creating its native map when absent.

#### Parameters

##### id

`string`

##### order

`number`

##### config

[`RoutePolicyEntry`](../interfaces/RoutePolicyEntry.md)

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### createPrefixList()

> **createPrefixList**(`id`, `entries?`, `options?`): `Promise`\<`void`\>

Defined in: src/resources/sdn/routing.ts:87

Creates a native prefix-list definition; route maps are created through their entries instead.

#### Parameters

##### id

`string`

##### entries?

readonly [`PrefixPolicyEntry`](../interfaces/PrefixPolicyEntry.md)[] = `[]`

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### deleteEntry()

> **deleteEntry**(`id`, `order`, `options?`): `Promise`\<`void`\>

Defined in: src/resources/sdn/routing.ts:204

Deletes one ordered native route-map entry; pinned endpoint has no digest parameter.

#### Parameters

##### id

`string`

##### order

`number`

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### deletePrefixList()

> **deletePrefixList**(`id`, `options?`): `Promise`\<`void`\>

Defined in: src/resources/sdn/routing.ts:142

Explicitly removes prefix-list configuration; native references/in-use checks remain authoritative.

#### Parameters

##### id

`string`

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### info()

> **info**(`id`, `options?`): `Promise`\<`unknown`\>

Defined in: src/resources/sdn/routing.ts:114

Reads a native prefix list or the existing route-map entry collection.

#### Parameters

##### id

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: src/resources/sdn/routing.ts:74

Lists desired/running/pending policy observations with raw native fields retained.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### prefixEntries()

> **prefixEntries**(`id`): [`PrefixListEntries`](PrefixListEntries.md)

Defined in: src/resources/sdn/routing.ts:106

Creates an inert sequence-specific resource for a native prefix list.

#### Parameters

##### id

`string`

#### Returns

[`PrefixListEntries`](PrefixListEntries.md)
