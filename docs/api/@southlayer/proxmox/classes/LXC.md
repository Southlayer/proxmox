# Class: LXC

Defined in: [src/resources/lxc/collection.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L30)

Node-local LXC discovery and provisioning; construction is inert.

## Methods

### create()

> **create**(`vmid`, `config`, `options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/collection.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L51)

Creates or restores a container once; requires VM.Allocate, Datastore.AllocateSpace and native feature privileges.

#### Parameters

##### vmid

`number`

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

##### options

[`LXCCreateOptions`](../interfaces/LXCCreateOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### get()

> **get**(`vmid`): [`Container`](Container.md)

Defined in: [src/resources/lxc/collection.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L47)

Constructs a handle without fetching existence or status.

#### Parameters

##### vmid

`number`

#### Returns

[`Container`](Container.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/lxc/collection.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L40)

Lists ACL-visible containers with native optional utilization fields; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
