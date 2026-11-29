# Class: CreatedToken

Defined in: [src/resources/access/users.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L21)

One-time token secret container; automatic inspection/JSON exclude the secret.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/access/users.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L25)

Full user@realm!token identity.

***

### info

> `readonly` **info**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/access/users.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L27)

Native token metadata, excluding the secret.

## Methods

### close()

> **close**(): `void`

Defined in: [src/resources/access/users.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L38)

Drops local references; JavaScript cannot promise secure memory erasure.

#### Returns

`void`

***

### secret()

> **secret**(): `string`

Defined in: [src/resources/access/users.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L34)

Explicit sensitive secret access; caller owns safe delivery and storage.

#### Returns

`string`

***

### toJSON()

> **toJSON**(): `object`

Defined in: [src/resources/access/users.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L42)

Safe metadata-only serialization.

#### Returns

##### id

> **id**: `string`

Full token identifier.
