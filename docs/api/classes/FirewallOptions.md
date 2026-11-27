# Class: FirewallOptions

Defined in: [src/resources/firewall/options.ts:51](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/options.ts#L51)

Native options resource; omitted fields never cause activation or default policy changes.

## Constructors

### Constructor

> **new FirewallOptions**(`scope`, `path`, `kind`): `FirewallOptions`

Defined in: [src/resources/firewall/options.ts:53](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/options.ts#L53)

Retains scope without reading configuration; groups have no options endpoint.

#### Parameters

##### scope

`NetworkScope`

##### path

readonly `string`[]

##### kind

[`FirewallScope`](../type-aliases/FirewallScope.md)

#### Returns

`FirewallOptions`

## Methods

### get()

> **get**(`options?`): `Promise`\<[`FirewallOptionsInfo`](../interfaces/FirewallOptionsInfo.md)\>

Defined in: [src/resources/firewall/options.ts:59](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/options.ts#L59)

Reads raw native settings and digest, preserving missing and backend-specific values.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallOptionsInfo`](../interfaces/FirewallOptionsInfo.md)\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/options.ts:77](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/options.ts#L77)

Explicitly updates supported scope fields. Never adds enable or a default policy automatically.

#### Parameters

##### config

[`FirewallOptionsConfiguration`](../interfaces/FirewallOptionsConfiguration.md)

##### options?

[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
