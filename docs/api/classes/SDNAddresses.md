# Class: SDNAddresses

Defined in: [src/resources/sdn/ipam.ts:243](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/ipam.ts#L243)

Explicit VNet IP/MAC mappings using verified native mutation endpoints.

## Constructors

### Constructor

> **new SDNAddresses**(`scope`, `vnet`): `SDNAddresses`

Defined in: [src/resources/sdn/ipam.ts:245](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/ipam.ts#L245)

Retains native VNet scope without reading or allocating an IP.

#### Parameters

##### scope

`NetworkScope`

##### vnet

`string`

#### Returns

`SDNAddresses`

## Methods

### assign()

> **assign**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:252](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/ipam.ts#L252)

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

Defined in: [src/resources/sdn/ipam.ts:304](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/ipam.ts#L304)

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

Defined in: [src/resources/sdn/ipam.ts:276](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/ipam.ts#L276)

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
