# Class: Access

Defined in: [src/resources/access/index.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L83)

Native users/groups/roles/ACLs; construction never performs a request.

## Properties

### acl

> `readonly` **acl**: [`ACLs`](ACLs.md)

Defined in: [src/resources/access/index.ts:92](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L92)

ACL assignment and removal.

***

### groups

> `readonly` **groups**: [`AccessEntries`](../../classes/AccessEntries.md)\<[`GroupConfig`](../../interfaces/GroupConfig.md)\>

Defined in: [src/resources/access/index.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L85)

Group definitions; membership is changed through users.configure.

***

### roles

> `readonly` **roles**: [`AccessEntries`](../../classes/AccessEntries.md)\<[`RoleConfig`](../../interfaces/RoleConfig.md) & `object`\>

Defined in: [src/resources/access/index.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L86)

Custom role definitions; native predefined role restrictions remain enforced.

***

### users

> `readonly` **users**: [`Users`](../../classes/Users.md)

Defined in: [src/resources/access/index.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L84)

User and group-membership administration.

## Methods

### permissions()

> **permissions**(`config?`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/access/index.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L106)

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

### realms()

> **realms**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/access/index.ts:129](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L129)

Lists configured native realms without pretending interactive login is a password flow.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
