# Class: SDNRouting

Defined in: [src/resources/sdn/routing.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L67)

Native ordered routing configuration with explicit synchronous writes.

## Methods

### configureEntry()

> **configureEntry**(`id`, `order`, `config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/routing.ts:221](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L221)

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

Defined in: [src/resources/sdn/routing.ts:157](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L157)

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

Defined in: [src/resources/sdn/routing.ts:193](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L193)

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

Defined in: [src/resources/sdn/routing.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L88)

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

Defined in: [src/resources/sdn/routing.ts:243](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L243)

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

Defined in: [src/resources/sdn/routing.ts:178](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L178)

Explicitly removes prefix-list configuration; native references/in-use checks remain authoritative.

#### Parameters

##### id

`string`

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### entryInfo()

> **entryInfo**(`id`, `order`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/sdn/routing.ts:137](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L137)

Reads one ordered native route-map entry in desired configuration.

#### Parameters

##### id

`string`

##### order

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### info()

> **info**(`id`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\> \| `Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/sdn/routing.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L116)

Reads a prefix list or native route-map entries; only route-map entries support running/pending views.

#### Parameters

##### id

`string`

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\> \| `Record`\<`string`, `unknown`\>[]\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/sdn/routing.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L74)

Lists desired/running/pending policy observations with raw native fields retained.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### prefixEntries()

> **prefixEntries**(`id`): [`PrefixListEntries`](PrefixListEntries.md)

Defined in: [src/resources/sdn/routing.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L108)

Creates an inert sequence-specific resource for a native prefix list.

#### Parameters

##### id

`string`

#### Returns

[`PrefixListEntries`](PrefixListEntries.md)
