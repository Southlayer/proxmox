# Interface: LXCProvisioningPlan

Defined in: [src/resources/provisioning/types.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L32)

Side-effect-free LXC template creation plan; no QEMU Guest Agent/Cloud-Init assumptions.

## Properties

### clone?

> `optional` **clone?**: `object`

Defined in: [src/resources/provisioning/types.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L40)

Explicit native source container clone, mutually exclusive with create.

#### options?

> `optional` **options?**: `Omit`\<[`LXCCloneOptions`](LXCCloneOptions.md), `"signal"` \| `"target"`\>

Explicit full/linked copy, pool and storage options.

#### vmid

> **vmid**: `number`

Source VMID on this node.

***

### config

> **config**: [`LXCConfig`](LXCConfig.md)

Defined in: [src/resources/provisioning/types.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L35)

Native LXC configuration snapshot.

***

### create?

> `optional` **create?**: `Omit`\<[`LXCCreateOptions`](LXCCreateOptions.md), `"signal"`\>

Defined in: [src/resources/provisioning/types.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L36)

Explicit native template/storage/pool/password options; choose create or clone.

***

### executionId?

> `optional` **executionId?**: `string`

Defined in: [src/resources/provisioning/types.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L33)

Stable run ID for explicit checkpoint reconstruction.

***

### start?

> `optional` **start?**: `boolean`

Defined in: [src/resources/provisioning/types.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L47)

Start only when explicitly true.

***

### vmid

> **vmid**: `number`

Defined in: [src/resources/provisioning/types.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/types.ts#L34)

New container VMID.
