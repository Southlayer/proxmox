# Class: FirewallOptions

Defined in: [src/resources/firewall/options.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/options.ts#L51)

Native options resource; omitted fields never cause activation or default policy changes.

## Methods

### get()

> **get**(`options?`): `Promise`\<[`FirewallOptionsInfo`](../interfaces/FirewallOptionsInfo.md)\>

Defined in: [src/resources/firewall/options.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/options.ts#L61)

Reads raw native settings and digest, preserving missing and backend-specific values.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallOptionsInfo`](../interfaces/FirewallOptionsInfo.md)\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/options.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/options.ts#L79)

Explicitly updates supported scope fields. Never adds enable or a default policy automatically.

#### Parameters

##### config

[`FirewallOptionsConfiguration`](../interfaces/FirewallOptionsConfiguration.md)

##### options?

[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
