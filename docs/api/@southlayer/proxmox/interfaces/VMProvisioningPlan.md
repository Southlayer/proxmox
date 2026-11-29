# Interface: VMProvisioningPlan

Defined in: [src/resources/provisioning/types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L5)

Side-effect-free QEMU clone/configuration/start plan.

## Properties

### allowUserDataReplacement?

> `optional` **allowUserDataReplacement?**: `boolean`

Defined in: [src/resources/provisioning/types.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L19)

Explicit consent for custom user-data replacement.

***

### clone?

> `optional` **clone?**: `Omit`\<[`CloneOptions`](CloneOptions.md), `"signal"` \| `"target"` \| `"newid"`\>

Defined in: [src/resources/provisioning/types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L9)

Explicit clone options excluding generated identity and cross-node target.

***

### cloudInit?

> `optional` **cloudInit?**: [`NativeCloudInitConfig`](NativeCloudInitConfig.md)

Defined in: [src/resources/provisioning/types.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L18)

Typed native Cloud-Init fields; custom references require explicit replacement consent below.

***

### cloudInitDrive?

> `optional` **cloudInitDrive?**: `object`

Defined in: [src/resources/provisioning/types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L20)

Explicit vacant Cloud-Init drive allocation.

#### slot

> **slot**: `` `scsi${number}` `` \| `` `sata${number}` `` \| `` `ide${number}` `` \| `` `virtio${number}` ``

Native disk slot.

#### storage

> **storage**: `string`

Native destination storage.

***

### config

> **config**: [`VMConfig`](VMConfig.md)

Defined in: [src/resources/provisioning/types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L8)

Typed desired hardware/network configuration.

***

### disks?

> `optional` **disks?**: readonly `object`[]

Defined in: [src/resources/provisioning/types.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L14)

Absolute disk growth targets; no implicit partition/filesystem resizing.

***

### executionId?

> `optional` **executionId?**: `string`

Defined in: [src/resources/provisioning/types.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L13)

Stable run ID for explicit checkpoint reconstruction.

***

### firewall?

> `optional` **firewall?**: readonly [`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)[]

Defined in: [src/resources/provisioning/types.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L24)

Native firewall rules in desired final order; creation never activates firewall globally.

***

### readiness?

> `optional` **readiness?**: `Omit`\<[`GuestWaitOptions`](GuestWaitOptions.md), `"signal"`\>

Defined in: [src/resources/provisioning/types.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L25)

Explicit Guest Agent readiness wait after startup; no Cloud-Init/application-ready inference.

***

### start?

> `optional` **start?**: `boolean`

Defined in: [src/resources/provisioning/types.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L29)

Start only when explicitly true.

***

### template

> **template**: `number`

Defined in: [src/resources/provisioning/types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L6)

Same-node source template VMID.

***

### vmid

> **vmid**: `number`

Defined in: [src/resources/provisioning/types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L7)

Explicit new VMID.
