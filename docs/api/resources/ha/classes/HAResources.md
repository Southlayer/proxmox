# Class: HAResources

Defined in: [src/resources/ha/index.ts:90](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L90)

HA registrations; reads require Sys.Audit and mutations Sys.Console on /.

## Methods

### create()

> **create**(`sid`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/index.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L106)

Registers a guest with Proxmox HA; default native desired state can start the guest.

#### Parameters

##### sid

`string`

##### config

[`HAConfig`](../interfaces/HAConfig.md)

##### options?

[`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### get()

> **get**(`sid`): [`HAResource`](HAResource.md)

Defined in: [src/resources/ha/index.ts:101](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L101)

Creates a resource handle; vm and ct types remain explicit.

#### Parameters

##### sid

`string`

#### Returns

[`HAResource`](HAResource.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/ha/index.ts:94](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L94)

Lists configured HA resources, including desired policy rather than completed failover.

#### Parameters

##### options?

[`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
