# Class: SDNAddresses

Defined in: [src/resources/sdn/ipam.ts:247](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L247)

Explicit VNet IP/MAC mappings using verified native mutation endpoints.

## Methods

### assign()

> **assign**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:258](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L258)

Reserves/assigns an explicit address through native IPAM; no local free-address guess.

#### Parameters

##### config

###### ip

`string`

Explicit requested IP.

###### mac

`string`

Associated MAC.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### release()

> **release**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:310](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L310)

Explicitly releases an IP/MAC association; never used for automatic cleanup.

#### Parameters

##### config

###### ip

`string`

IP to release.

###### mac

`string`

Associated MAC.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:282](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L282)

Explicitly replaces a MAC's native mapping; upstream manages restoration on failure.

#### Parameters

##### config

###### ip

`string`

Replacement IP.

###### mac

`string`

Existing MAC.

###### vmid?

`number`

Optional VM association.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
