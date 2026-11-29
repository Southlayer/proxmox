# Class: Pool

Defined in: [src/resources/pools/index.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L59)

Native resource group; pool membership does not constitute tenant isolation.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/pools/index.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L64)

Native validated pool identity.

## Accessors

### members

#### Get Signature

> **get** **members**(): `object`

Defined in: [src/resources/pools/index.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L69)

Returns explicit membership helpers without I/O.

##### Returns

###### list

> **list**: (`options`) => `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Reads native guest/storage/network membership observations.

###### Parameters

###### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

###### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/pools/index.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L95)

Adds/removes only explicitly supplied memberships; server enforces guest/storage permissions.

#### Parameters

##### config

[`PoolUpdate`](../interfaces/PoolUpdate.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/pools/index.ts:133](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L133)

Removes native pool configuration only; does not delete member resources.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/pools/index.ts:80](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L80)

Reads the modern collection query endpoint; deprecated path endpoints cannot address nested pools.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>
