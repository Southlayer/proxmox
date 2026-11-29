# Interface: DirectoryRealm

Defined in: [src/resources/access/realms.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L12)

Verified LDAP/AD configuration subset; native escape hatch supports other plugin options.

## Extends

- [`RealmBase`](RealmBase.md)

## Properties

### base\_dn?

> `optional` **base\_dn?**: `string`

Defined in: [src/resources/access/realms.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L16)

LDAP search base; required for LDAP creation.

***

### bind\_dn?

> `optional` **bind\_dn?**: `string`

Defined in: [src/resources/access/realms.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L19)

Sensitive bind identity.

***

### capath?

> `optional` **capath?**: `string`

Defined in: [src/resources/access/realms.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L25)

Trusted node-side CA directory path, not a local SDK path.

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

### domain?

> `optional` **domain?**: `string`

Defined in: [src/resources/access/realms.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L18)

AD domain; required for AD creation.

***

### mode?

> `optional` **mode?**: `"ldap"` \| `"ldaps"` \| `"ldap+starttls"`

Defined in: [src/resources/access/realms.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L21)

Node-side directory protocol; SDK creation default ldaps.

***

### password?

> `optional` **password?**: `string`

Defined in: [src/resources/access/realms.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L20)

Sensitive bind password; stored remotely by PVE.

***

### port?

> `optional` **port?**: `number`

Defined in: [src/resources/access/realms.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L24)

Port override.

***

### server1?

> `optional` **server1?**: `string`

Defined in: [src/resources/access/realms.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L14)

Trusted node-side server address.

***

### server2?

> `optional` **server2?**: `string`

Defined in: [src/resources/access/realms.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L15)

Optional fallback server.

***

### type

> **type**: `"ldap"` \| `"ad"`

Defined in: [src/resources/access/realms.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L13)

LDAP or Active Directory native plugin.

***

### user\_attr?

> `optional` **user\_attr?**: `string`

Defined in: [src/resources/access/realms.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L17)

Username attribute; required for LDAP creation.

***

### verify?

> `optional` **verify?**: `boolean`

Defined in: [src/resources/access/realms.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L23)

Node-side remote TLS validation; SDK creation default true.
