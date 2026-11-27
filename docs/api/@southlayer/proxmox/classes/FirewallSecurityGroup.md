# Class: FirewallSecurityGroup

Defined in: [src/resources/firewall/groups.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L84)

Native shared security group; nested group references are not supported by native group rules.

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/firewall/groups.ts:99](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L99)

Shared group name.

## Accessors

### rules

#### Get Signature

> **get** **rules**(): [`FirewallRules`](FirewallRules.md)

Defined in: [src/resources/firewall/groups.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L87)

Lazily exposes rules at the native group path, without an invented /rules suffix.

##### Returns

[`FirewallRules`](FirewallRules.md)

## Methods

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/groups.ts:144](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L144)

Explicitly deletes a shared group; native reference checks apply and no digest is exposed.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### info()

> **info**(`options?`): `Promise`\<[`SecurityGroupInfo`](../interfaces/SecurityGroupInfo.md) \| `undefined`\>

Defined in: [src/resources/firewall/groups.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L104)

Reads metadata from the native group list; there is no separate metadata GET endpoint.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SecurityGroupInfo`](../interfaces/SecurityGroupInfo.md) \| `undefined`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/groups.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/groups.ts#L112)

Explicitly updates a description or renames shared references via native POST rename semantics.

#### Parameters

##### config

###### comment?

`string`

Explicit replacement description.

###### name?

`string`

Explicit new name; omission keeps current name.

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>
