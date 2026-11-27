# Class: FirewallIPSet

Defined in: [src/resources/firewall/ipsets.ts:106](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L106)

Native IP-set handle; all address additions/deletions are explicit.

## Constructors

### Constructor

> **new FirewallIPSet**(`scope`, `path`, `name`): `FirewallIPSet`

Defined in: [src/resources/firewall/ipsets.ts:108](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L108)

Retains parent and validated name without network activity.

#### Parameters

##### scope

`NetworkScope`

##### path

readonly `string`[]

##### name

`string`

Native IP-set name.

#### Returns

`FirewallIPSet`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/firewall/ipsets.ts:111](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L111)

Native IP-set name.

## Methods

### add()

> **add**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:124](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L124)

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

---

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:231](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L231)

Deletes an empty set; force explicitly authorizes deleting its members. No automatic destructive cleanup.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`void`\>

---

### entry()

> **entry**(`cidr`, `options?`): `Promise`\<[`FirewallIPSetEntry`](../interfaces/FirewallIPSetEntry.md)\>

Defined in: [src/resources/firewall/ipsets.ts:151](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L151)

Reads an existing native entry; CIDR is one decoded path segment, encoded once by the transport.

#### Parameters

##### cidr

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallIPSetEntry`](../interfaces/FirewallIPSetEntry.md)\>

---

### list()

> **list**(`options?`): `Promise`\<[`FirewallIPSetEntry`](../interfaces/FirewallIPSetEntry.md)[]\>

Defined in: [src/resources/firewall/ipsets.ts:116](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L116)

Lists existing IP/CIDR/alias entries and native digest evidence.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallIPSetEntry`](../interfaces/FirewallIPSetEntry.md)[]\>

---

### remove()

> **remove**(`cidr`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:189](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L189)

Explicitly removes one native entry; does not remove its source alias or unrelated entries.

#### Parameters

##### cidr

`string`

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:204](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L204)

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

---

### updateEntry()

> **updateEntry**(`cidr`, `config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/ipsets.ts:162](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L162)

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
