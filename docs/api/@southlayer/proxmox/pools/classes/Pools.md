# Class: Pools

Defined in: [src/resources/pools/index.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L23)

Inert collection of native ACL-controlled pools.

## Methods

### create()

> **create**(`id`, `comment?`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/pools/index.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L39)

Explicitly creates native pool configuration; requires Pool.Allocate.

#### Parameters

##### id

`string`

##### comment?

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### get()

> **get**(`id`): [`Pool`](Pool.md)

Defined in: [src/resources/pools/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L34)

Creates a handle without checking existence; supports up to three native nesting levels.

#### Parameters

##### id

`string`

#### Returns

[`Pool`](Pool.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/pools/index.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L27)

Lists pools visible through Pool.Audit.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
