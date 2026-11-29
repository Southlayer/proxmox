# Class: LXC

Defined in: [src/resources/lxc/collection.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L32)

Node-local LXC discovery and provisioning; construction is inert.

## Accessors

### nodeName

#### Get Signature

> **get** **nodeName**(): `string`

Defined in: [src/resources/lxc/collection.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L34)

Native node identity for explicit provisioning scope checks.

##### Returns

`string`

## Methods

### assertVmidAvailable()

> **assertVmidAvailable**(`vmid`, `options?`): `Promise`\<`number`\>

Defined in: [src/resources/lxc/collection.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L38)

Checks global ACL-visible VMID availability; native creation remains authoritative and non-atomic.

#### Parameters

##### vmid

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`number`\>

***

### create()

> **create**(`vmid`, `config`, `options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/collection.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L70)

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

Defined in: [src/resources/lxc/collection.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L66)

Constructs a handle without fetching existence or status.

#### Parameters

##### vmid

`number`

#### Returns

[`Container`](Container.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/lxc/collection.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L59)

Lists ACL-visible containers with native optional utilization fields; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### provision()

> **provision**(`plan`): [`ProvisioningExecution`](ProvisioningExecution.md)

Defined in: [src/resources/lxc/collection.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L46)

Creates an explicit demand-driven provisioning execution; no write is issued until wait().

#### Parameters

##### plan

[`LXCProvisioningPlan`](../interfaces/LXCProvisioningPlan.md)

#### Returns

[`ProvisioningExecution`](ProvisioningExecution.md)
