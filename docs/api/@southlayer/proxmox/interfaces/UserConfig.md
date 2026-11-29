# Interface: UserConfig

Defined in: src/resources/access/types.ts:2

Native user settings. Groups replace membership unless append is requested on update.

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: src/resources/access/types.ts:8

Description.

***

### email?

> `optional` **email?**: `string`

Defined in: src/resources/access/types.ts:7

Email address.

***

### enable?

> `optional` **enable?**: `boolean`

Defined in: src/resources/access/types.ts:3

Enable login; false disables the account.

***

### expire?

> `optional` **expire?**: `number`

Defined in: src/resources/access/types.ts:4

Expiry in Unix seconds; zero means no expiry.

***

### firstname?

> `optional` **firstname?**: `string`

Defined in: src/resources/access/types.ts:5

First name.

***

### groups?

> `optional` **groups?**: `string`

Defined in: src/resources/access/types.ts:9

Native comma-separated group IDs.

***

### keys?

> `optional` **keys?**: `string`

Defined in: src/resources/access/types.ts:10

Native authentication key settings.

***

### lastname?

> `optional` **lastname?**: `string`

Defined in: src/resources/access/types.ts:6

Last name.
