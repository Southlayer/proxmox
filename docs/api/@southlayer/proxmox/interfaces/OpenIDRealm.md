# Interface: OpenIDRealm

Defined in: [src/resources/access/realms.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L28)

Verified OpenID realm configuration; interactive login is separate from SDK password authentication.

## Extends

- [`RealmBase`](RealmBase.md)

## Properties

### autocreate?

> `optional` **autocreate?**: `boolean`

Defined in: [src/resources/access/realms.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L33)

Explicit native user auto-creation, default native false.

***

### client-id?

> `optional` **client-id?**: `string`

Defined in: [src/resources/access/realms.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L31)

Native client ID.

***

### client-key?

> `optional` **client-key?**: `string`

Defined in: [src/resources/access/realms.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L32)

Sensitive client secret.

***

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/access/realms.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L9)

Description.

#### Inherited from

[`RealmBase`](RealmBase.md).[`comment`](RealmBase.md#comment)

***

### default?

> `optional` **default?**: `boolean`

Defined in: [src/resources/access/realms.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L8)

Select as native default login realm.

#### Inherited from

[`RealmBase`](RealmBase.md).[`default`](RealmBase.md#default)

***

### issuer-url?

> `optional` **issuer-url?**: `string`

Defined in: [src/resources/access/realms.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L30)

Trusted HTTPS issuer URL.

***

### type

> **type**: `"openid"`

Defined in: [src/resources/access/realms.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L29)

Native interactive OpenID plugin.
