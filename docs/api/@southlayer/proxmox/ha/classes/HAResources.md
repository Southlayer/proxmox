# Class: HAResources

Defined in: src/resources/ha/index.ts:86

HA registrations; reads require Sys.Audit and mutations Sys.Console on /.

## Methods

### create()

> **create**(`sid`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: src/resources/ha/index.ts:102

Registers a guest with Proxmox HA; default native desired state can start the guest.

#### Parameters

##### sid

`string`

##### config

[`HAConfig`](../interfaces/HAConfig.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### get()

> **get**(`sid`): [`HAResource`](HAResource.md)

Defined in: src/resources/ha/index.ts:97

Creates a resource handle; vm and ct types remain explicit.

#### Parameters

##### sid

`string`

#### Returns

[`HAResource`](HAResource.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: src/resources/ha/index.ts:90

Lists configured HA resources, including desired policy rather than completed failover.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
