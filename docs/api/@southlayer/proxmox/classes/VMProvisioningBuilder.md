# Class: VMProvisioningBuilder

Defined in: [src/resources/provisioning/builders.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L19)

Immutable-input builder; native config validation occurs before execution is created.

## Constructors

### Constructor

> **new VMProvisioningBuilder**(): `VMProvisioningBuilder`

#### Returns

`VMProvisioningBuilder`

## Methods

### balloon()

> **balloon**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L47)

Sets native balloon target in MiB; zero disables ballooning.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### build()

> **build**(): [`VMProvisioningPlan`](../interfaces/VMProvisioningPlan.md)

Defined in: [src/resources/provisioning/builders.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L147)

Returns a validated local snapshot with no network activity.

#### Returns

[`VMProvisioningPlan`](../interfaces/VMProvisioningPlan.md)

***

### cloning()

> **cloning**(`options`): `this`

Defined in: [src/resources/provisioning/builders.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L51)

Sets explicit clone copy/storage/pool options without selecting another target node.

#### Parameters

##### options

`NonNullable`\<[`VMProvisioningPlan`](../interfaces/VMProvisioningPlan.md)\[`"clone"`\]\>

#### Returns

`this`

***

### cloudInit()

> **cloudInit**(`config`, `allowUserDataReplacement?`): `this`

Defined in: [src/resources/provisioning/builders.ts:92](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L92)

Sets native guest initialization; SSH keys and IPv4/IPv6 use existing Cloud-Init types.

#### Parameters

##### config

[`NativeCloudInitConfig`](../interfaces/NativeCloudInitConfig.md)

##### allowUserDataReplacement?

`boolean` = `false`

#### Returns

`this`

***

### cloudInitDrive()

> **cloudInitDrive**(`slot`, `storage`): `this`

Defined in: [src/resources/provisioning/builders.ts:102](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L102)

Explicitly attaches a new Cloud-Init drive to a vacant native slot.

#### Parameters

##### slot

`` `scsi${number}` `` \| `` `sata${number}` `` \| `` `ide${number}` `` \| `` `virtio${number}` ``

##### storage

`string`

#### Returns

`this`

***

### configure()

> **configure**(`config`): `this`

Defined in: [src/resources/provisioning/builders.ts:133](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L133)

Merges typed native configuration defensively.

#### Parameters

##### config

[`VMConfig`](../interfaces/VMConfig.md)

#### Returns

`this`

***

### cpu()

> **cpu**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L39)

Configures CPU allocation/model using the authoritative existing builder.

#### Parameters

##### value

[`CPUConfig`](../interfaces/CPUConfig.md)

#### Returns

`this`

***

### diskSize()

> **diskSize**(`slot`, `size`): `this`

Defined in: [src/resources/provisioning/builders.ts:80](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L80)

Adds an explicit absolute disk capacity stage; no implicit shrink or guest filesystem changes.

#### Parameters

##### slot

`` `scsi${number}` `` \| `` `sata${number}` `` \| `` `ide${number}` `` \| `` `virtio${number}` ``

##### size

`` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

#### Returns

`this`

***

### firewall()

> **firewall**(`rules`): `this`

Defined in: [src/resources/provisioning/builders.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L110)

Adds explicit native firewall definitions, never implicit global firewall activation.

#### Parameters

##### rules

readonly [`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)[]

#### Returns

`this`

***

### full()

> **full**(`enabled`): `this`

Defined in: [src/resources/provisioning/builders.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L56)

Explicit full/linked clone mode; absence preserves upstream semantics.

#### Parameters

##### enabled

`boolean`

#### Returns

`this`

***

### interface()

> **interface**(`entry`): `this`

Defined in: [src/resources/provisioning/builders.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L88)

Sets typed native networking using the existing VM interface serializer.

#### Parameters

##### entry

[`NetworkEntry`](../interfaces/NetworkEntry.md)

#### Returns

`this`

***

### memory()

> **memory**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L43)

Sets configured memory in MiB.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### name()

> **name**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L35)

Sets the VM name using the existing validated VM builder.

#### Parameters

##### value

`string`

#### Returns

`this`

***

### pool()

> **pool**(`id`): `this`

Defined in: [src/resources/provisioning/builders.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L72)

Sets native pool membership during clone.

#### Parameters

##### id

`string`

#### Returns

`this`

***

### readiness()

> **readiness**(`options?`): `this`

Defined in: [src/resources/provisioning/builders.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L115)

Requests native Guest Agent readiness after separately authorized startup.

#### Parameters

##### options?

`NonNullable`\<[`VMProvisioningPlan`](../interfaces/VMProvisioningPlan.md)\[`"readiness"`\]\> = `{}`

#### Returns

`this`

***

### start()

> **start**(`enabled`): `this`

Defined in: [src/resources/provisioning/builders.ts:139](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L139)

Explicitly authorizes startup after clone/configuration completion.

#### Parameters

##### enabled

`boolean`

#### Returns

`this`

***

### storage()

> **storage**(`id`): `this`

Defined in: [src/resources/provisioning/builders.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L64)

Selects native clone destination storage; backend compatibility remains native.

#### Parameters

##### id

`string`

#### Returns

`this`

***

### template()

> **template**(`vmid`): `this`

Defined in: [src/resources/provisioning/builders.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L121)

Selects an explicit same-node template.

#### Parameters

##### vmid

`number`

#### Returns

`this`

***

### vmid()

> **vmid**(`vmid`): `this`

Defined in: [src/resources/provisioning/builders.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L127)

Selects a VMID without reserving it.

#### Parameters

##### vmid

`number`

#### Returns

`this`
