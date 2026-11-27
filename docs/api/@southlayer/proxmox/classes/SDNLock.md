# Class: SDNLock

Defined in: [src/resources/sdn/locking.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/locking.ts#L41)

Native persisted global SDN lock, not a lease, isolated transaction or ownership guarantee.

## Accessors

### token

#### Get Signature

> **get** **token**(): `string`

Defined in: [src/resources/sdn/locking.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/locking.ts#L54)

Explicitly exposes the native control token for lock-aware mutations; do not log it.

##### Returns

`string`

## Methods

### release()

> **release**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/locking.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/locking.ts#L62)

Explicitly releases the native lock. DELETE uses the native query parameter contract, not a fabricated body.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### toJSON()

> **toJSON**(): [`SDNLockReference`](../interfaces/SDNLockReference.md)

Defined in: [src/resources/sdn/locking.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/locking.ts#L58)

Returns only redacted lock metadata during JSON serialization.

#### Returns

[`SDNLockReference`](../interfaces/SDNLockReference.md)
