# Class: FirewallSecurityGroup

Defined in: [src/resources/firewall/groups.ts:82](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/groups.ts#L82)

Native shared security group; nested group references are not supported by native group rules.

## Constructors

### Constructor

> **new FirewallSecurityGroup**(`scope`, `name`): `FirewallSecurityGroup`

Defined in: [src/resources/firewall/groups.ts:93](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/groups.ts#L93)

Validates identity without loading group metadata/rules.

#### Parameters

##### scope

`NetworkScope`

##### name

`string`

Shared group name.

#### Returns

`FirewallSecurityGroup`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/firewall/groups.ts:95](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/groups.ts#L95)

Shared group name.

## Accessors

### rules

#### Get Signature

> **get** **rules**(): [`FirewallRules`](FirewallRules.md)

Defined in: [src/resources/firewall/groups.ts:85](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/groups.ts#L85)

Lazily exposes rules at the native group path, without an invented /rules suffix.

##### Returns

[`FirewallRules`](FirewallRules.md)

## Methods

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/groups.ts:140](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/groups.ts#L140)

Explicitly deletes a shared group; native reference checks apply and no digest is exposed.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### info()

> **info**(`options?`): `Promise`\<[`SecurityGroupInfo`](../interfaces/SecurityGroupInfo.md) \| `undefined`\>

Defined in: [src/resources/firewall/groups.ts:100](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/groups.ts#L100)

Reads metadata from the native group list; there is no separate metadata GET endpoint.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SecurityGroupInfo`](../interfaces/SecurityGroupInfo.md) \| `undefined`\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/groups.ts:108](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/groups.ts#L108)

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
