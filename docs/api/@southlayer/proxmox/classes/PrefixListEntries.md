# Class: PrefixListEntries

Defined in: [src/resources/sdn/prefix-entries.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/prefix-entries.ts#L16)

Native sequence-specific prefix edits, separate from whole-list replacement.

## Methods

### configure()

> **configure**(`seq`, `config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/prefix-entries.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/prefix-entries.ts#L49)

Updates a sequence with optional native digest; prefix-relative constraints are checked upstream when the prefix is omitted.

#### Parameters

##### seq

`number`

##### config

[`PrefixEntryUpdate`](../interfaces/PrefixEntryUpdate.md)

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/prefix-entries.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/prefix-entries.ts#L37)

Creates an entry; this native POST has no digest parameter.

#### Parameters

##### config

[`PrefixPolicyEntry`](../interfaces/PrefixPolicyEntry.md)

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### delete()

> **delete**(`seq`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/prefix-entries.ts:94](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/prefix-entries.ts#L94)

Deletes one sequence with native reference checks; this endpoint has no digest parameter.

#### Parameters

##### seq

`number`

##### options?

[`RoutingWriteOptions`](../interfaces/RoutingWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### info()

> **info**(`seq`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/sdn/prefix-entries.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/prefix-entries.ts#L30)

Reads one native sequence without assuming a missing item is an empty list.

#### Parameters

##### seq

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/sdn/prefix-entries.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/prefix-entries.ts#L23)

Reads native entries with SDN.Audit on the parent list.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
