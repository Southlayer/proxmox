# Class: FirewallSecurityGroups

Defined in: [src/resources/firewall/groups.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L37)

Shared security groups; applications are responsible for authorization and ownership.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`FirewallSecurityGroup`](FirewallSecurityGroup.md)\>

Defined in: [src/resources/firewall/groups.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L55)

Explicitly creates a shared group and returns an inert handle without a second request.

#### Parameters

##### config

###### comment?

`string`

One-line description.

###### name

`string`

Native shared name, 2–18 characters.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallSecurityGroup`](FirewallSecurityGroup.md)\>

***

### get()

> **get**(`name`): [`FirewallSecurityGroup`](FirewallSecurityGroup.md)

Defined in: [src/resources/firewall/groups.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L51)

Creates a lazy group/rule handle; construction does not test existence.

#### Parameters

##### name

`string`

#### Returns

[`FirewallSecurityGroup`](FirewallSecurityGroup.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SecurityGroupInfo`](../interfaces/SecurityGroupInfo.md)[]\>

Defined in: [src/resources/firewall/groups.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L43)

Lists native shared groups and list digests, without per-rule discovery.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SecurityGroupInfo`](../interfaces/SecurityGroupInfo.md)[]\>
