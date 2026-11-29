# Interface: LXCProvisioningPlan

Defined in: [src/resources/provisioning/index.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L27)

Side-effect-free LXC template creation plan; no QEMU Guest Agent/Cloud-Init assumptions.

## Properties

### config

> **config**: [`LXCConfig`](../../interfaces/LXCConfig.md)

Defined in: [src/resources/provisioning/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L29)

Native LXC configuration snapshot.

***

### create

> **create**: [`LXCCreateOptions`](../../interfaces/LXCCreateOptions.md)

Defined in: [src/resources/provisioning/index.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L30)

Explicit native template/storage/pool/password options.

***

### start?

> `optional` **start?**: `boolean`

Defined in: [src/resources/provisioning/index.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L31)

Start only when explicitly true.

***

### vmid

> **vmid**: `number`

Defined in: [src/resources/provisioning/index.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L28)

New container VMID.
