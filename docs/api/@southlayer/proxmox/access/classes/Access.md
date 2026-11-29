# Class: Access

Defined in: [src/resources/access/index.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L84)

Native users/groups/roles/ACLs; construction never performs a request.

## Properties

### acl

> `readonly` **acl**: [`ACLs`](ACLs.md)

Defined in: [src/resources/access/index.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L95)

ACL assignment and removal.

***

### domains

> `readonly` **domains**: [`RealmDefinitions`](../../classes/RealmDefinitions.md)

Defined in: [src/resources/access/index.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L85)

Native realm definition administration; existing realms() discovery remains compatible.

***

### groups

> `readonly` **groups**: [`AccessEntries`](../../classes/AccessEntries.md)\<[`GroupConfig`](../../interfaces/GroupConfig.md)\>

Defined in: [src/resources/access/index.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L87)

Group definitions; membership is changed through users.configure.

***

### roles

> `readonly` **roles**: [`AccessEntries`](../../classes/AccessEntries.md)\<[`RoleConfig`](../../interfaces/RoleConfig.md), [`RoleConfig`](../../interfaces/RoleConfig.md) & `object`\>

Defined in: [src/resources/access/index.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L88)

Custom role definitions; native predefined role restrictions remain enforced.

***

### users

> `readonly` **users**: [`Users`](../../classes/Users.md)

Defined in: [src/resources/access/index.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L86)

User and group-membership administration.

## Methods

### permissions()

> **permissions**(`config?`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/access/index.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L116)

Reads effective permissions for the caller, user or full token identity; requires native audit privileges for others.

#### Parameters

##### config?

###### path?

`string`

Specific native ACL path; omit for full tree.

###### userid?

`string`

User or full token ID; omit for caller.

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### privileges()

> **privileges**(`options?`): `Promise`\<`string`[]\>

Defined in: [src/resources/access/index.ts:139](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L139)

Discovers native privilege names through the built-in Administrator role, whose upstream definition contains all privileges.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`string`[]\>

***

### realms()

> **realms**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/access/index.ts:144](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L144)

Lists configured native realms without pretending interactive login is a password flow.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
