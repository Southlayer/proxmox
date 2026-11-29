# Class: VMProvisioningBuilder

Defined in: [src/resources/provisioning/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L34)

Immutable-input builder; native config validation occurs before execution is created.

## Constructors

### Constructor

> **new VMProvisioningBuilder**(): `VMProvisioningBuilder`

#### Returns

`VMProvisioningBuilder`

## Methods

### build()

> **build**(): [`VMProvisioningPlan`](../interfaces/VMProvisioningPlan.md)

Defined in: [src/resources/provisioning/index.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L66)

Returns a validated local snapshot with no network activity.

#### Returns

[`VMProvisioningPlan`](../interfaces/VMProvisioningPlan.md)

***

### configure()

> **configure**(`config`): `this`

Defined in: [src/resources/provisioning/index.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L52)

Merges typed native configuration defensively.

#### Parameters

##### config

[`VMConfig`](../../interfaces/VMConfig.md)

#### Returns

`this`

***

### start()

> **start**(`enabled`): `this`

Defined in: [src/resources/provisioning/index.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L58)

Explicitly authorizes startup after clone/configuration completion.

#### Parameters

##### enabled

`boolean`

#### Returns

`this`

***

### template()

> **template**(`vmid`): `this`

Defined in: [src/resources/provisioning/index.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L40)

Selects an explicit same-node template.

#### Parameters

##### vmid

`number`

#### Returns

`this`

***

### vmid()

> **vmid**(`vmid`): `this`

Defined in: [src/resources/provisioning/index.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L46)

Selects a VMID without reserving it.

#### Parameters

##### vmid

`number`

#### Returns

`this`
