# Class: FirewallSecurityGroups

Defined in: [src/resources/firewall/groups.ts:37](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L37)

Shared security groups; applications are responsible for authorization and ownership.

## Constructors

### Constructor

> **new FirewallSecurityGroups**(`scope`): `FirewallSecurityGroups`

Defined in: [src/resources/firewall/groups.ts:39](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L39)

Retains datacenter scope without network activity.

#### Parameters

##### scope

`NetworkScope`

#### Returns

`FirewallSecurityGroups`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`FirewallSecurityGroup`](FirewallSecurityGroup.md)\>

Defined in: [src/resources/firewall/groups.ts:53](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L53)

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

Defined in: [src/resources/firewall/groups.ts:49](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L49)

Creates a lazy group/rule handle; construction does not test existence.

#### Parameters

##### name

`string`

#### Returns

[`FirewallSecurityGroup`](FirewallSecurityGroup.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SecurityGroupInfo`](../interfaces/SecurityGroupInfo.md)[]\>

Defined in: [src/resources/firewall/groups.ts:41](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L41)

Lists native shared groups and list digests, without per-rule discovery.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SecurityGroupInfo`](../interfaces/SecurityGroupInfo.md)[]\>
