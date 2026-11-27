# Class: SDNLock

Defined in: [src/resources/sdn/locking.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/locking.ts#L41)

Native persisted global SDN lock, not a lease, isolated transaction or ownership guarantee.

## Constructors

### Constructor

> **new SDNLock**(`scope`, `token`): `SDNLock`

Defined in: [src/resources/sdn/locking.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/locking.ts#L44)

Validates a returned/restored token locally; no remote acquisition or renewal occurs.

#### Parameters

##### scope

`NetworkScope`

##### token

`string`

#### Returns

`SDNLock`

## Accessors

### token

#### Get Signature

> **get** **token**(): `string`

Defined in: [src/resources/sdn/locking.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/locking.ts#L52)

Explicitly exposes the native control token for lock-aware mutations; do not log it.

##### Returns

`string`

## Methods

### release()

> **release**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/locking.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/locking.ts#L60)

Explicitly releases the native lock. DELETE uses the native query parameter contract, not a fabricated body.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### toJSON()

> **toJSON**(): `SDNLockReference`

Defined in: [src/resources/sdn/locking.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/locking.ts#L56)

Returns only redacted lock metadata during JSON serialization.

#### Returns

`SDNLockReference`
