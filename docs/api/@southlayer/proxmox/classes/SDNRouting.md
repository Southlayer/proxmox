# Class: SDNRouting

Defined in: [src/resources/sdn/routing.ts:71](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L71)

Native ordered routing configuration with explicit synchronous writes.

## Methods

### configureEntry()

> **configureEntry**(`id`, `order`, `config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/routing.ts:239](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L239)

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

Defined in: [src/resources/sdn/routing.ts:175](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L175)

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

Defined in: [src/resources/sdn/routing.ts:211](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L211)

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

Defined in: [src/resources/sdn/routing.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L106)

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

Defined in: [src/resources/sdn/routing.ts:261](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L261)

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

Defined in: [src/resources/sdn/routing.ts:196](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L196)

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

Defined in: [src/resources/sdn/routing.ts:155](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L155)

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

Defined in: [src/resources/sdn/routing.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L134)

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

Defined in: [src/resources/sdn/routing.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L78)

Lists desired/running/pending policy observations with raw native fields retained.

#### Parameters

##### options?

[`RoutingReadOptions`](../interfaces/RoutingReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### prefixEntries()

> **prefixEntries**(`id`): [`PrefixListEntries`](PrefixListEntries.md)

Defined in: [src/resources/sdn/routing.ts:126](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L126)

Creates an inert sequence-specific resource for a native prefix list.

#### Parameters

##### id

`string`

#### Returns

[`PrefixListEntries`](PrefixListEntries.md)
