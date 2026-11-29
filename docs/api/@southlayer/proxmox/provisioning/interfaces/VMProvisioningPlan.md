# Interface: VMProvisioningPlan

Defined in: [src/resources/provisioning/index.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L16)

Side-effect-free QEMU clone/configuration/start plan.

## Properties

### clone?

> `optional` **clone?**: `Omit`\<[`CloneOptions`](../../interfaces/CloneOptions.md), `"signal"` \| `"target"` \| `"newid"`\>

Defined in: [src/resources/provisioning/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L20)

Explicit clone options excluding generated identity and cross-node target.

***

### config

> **config**: [`VMConfig`](../../interfaces/VMConfig.md)

Defined in: [src/resources/provisioning/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L19)

Typed desired hardware/network configuration.

***

### start?

> `optional` **start?**: `boolean`

Defined in: [src/resources/provisioning/index.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L24)

Start only when explicitly true.

***

### template

> **template**: `number`

Defined in: [src/resources/provisioning/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L17)

Same-node source template VMID.

***

### vmid

> **vmid**: `number`

Defined in: [src/resources/provisioning/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L18)

Explicit new VMID.
