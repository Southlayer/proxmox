# Class: FirewallIPSet

Defined in: [src/resources/firewall/ipsets.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L108)

Native IP-set handle; all address additions/deletions are explicit.

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/firewall/ipsets.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L115)

Native IP-set name.

## Methods

### add()

> **add**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L128)

Adds one explicit address/network/alias. Native creation exposes no entry digest guard.

#### Parameters

##### config

###### cidr

`string`

Address, canonical CIDR or existing alias.

###### comment?

`string`

One-line comment.

###### nomatch?

`boolean`

Native exclusion.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:235](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L235)

Deletes an empty set; force explicitly authorizes deleting its members. No automatic destructive cleanup.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`void`\>

***

### entry()

> **entry**(`cidr`, `options?`): `Promise`\<[`FirewallIPSetEntry`](../interfaces/FirewallIPSetEntry.md)\>

Defined in: [src/resources/firewall/ipsets.ts:155](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L155)

Reads an existing native entry; CIDR is one decoded path segment, encoded once by the transport.

#### Parameters

##### cidr

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallIPSetEntry`](../interfaces/FirewallIPSetEntry.md)\>

***

### list()

> **list**(`options?`): `Promise`\<[`FirewallIPSetEntry`](../interfaces/FirewallIPSetEntry.md)[]\>

Defined in: [src/resources/firewall/ipsets.ts:120](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L120)

Lists existing IP/CIDR/alias entries and native digest evidence.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallIPSetEntry`](../interfaces/FirewallIPSetEntry.md)[]\>

***

### remove()

> **remove**(`cidr`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:193](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L193)

Explicitly removes one native entry; does not remove its source alias or unrelated entries.

#### Parameters

##### cidr

`string`

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:208](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L208)

Updates set metadata or explicitly renames it via the verified collection POST semantics.

#### Parameters

##### config

###### comment?

`string`

Explicit comment.

###### name?

`string`

New name, omitted to retain current identity.

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

***

### updateEntry()

> **updateEntry**(`cidr`, `config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:166](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L166)

Explicitly changes entry exclusion/comment with native digest protection.

#### Parameters

##### cidr

`string`

##### config

###### comment?

`string`

One-line comment.

###### nomatch?

`boolean`

Native exclusion.

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>
