# Interface: UserConfig

Defined in: [src/resources/access/types.ts:2](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L2)

Native user settings. Groups replace membership unless append is requested on update.

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/access/types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L8)

Description.

***

### email?

> `optional` **email?**: `string`

Defined in: [src/resources/access/types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L7)

Email address.

***

### enable?

> `optional` **enable?**: `boolean`

Defined in: [src/resources/access/types.ts:3](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L3)

Enable login; false disables the account.

***

### expire?

> `optional` **expire?**: `number`

Defined in: [src/resources/access/types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L4)

Expiry in Unix seconds; zero means no expiry.

***

### firstname?

> `optional` **firstname?**: `string`

Defined in: [src/resources/access/types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L5)

First name.

***

### groups?

> `optional` **groups?**: `string`

Defined in: [src/resources/access/types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L9)

Native comma-separated group IDs.

***

### keys?

> `optional` **keys?**: `string`

Defined in: [src/resources/access/types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L10)

Native authentication key settings.

***

### lastname?

> `optional` **lastname?**: `string`

Defined in: [src/resources/access/types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L6)

Last name.
