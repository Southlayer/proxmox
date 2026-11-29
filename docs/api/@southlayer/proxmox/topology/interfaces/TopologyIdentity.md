# Interface: TopologyIdentity

Defined in: [src/resources/topology/index.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L25)

Explicit cluster-qualified graph lookup; numeric guest IDs resolve native type/VMID keys.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/topology/index.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L26)

Application cluster identity.

***

### id

> **id**: `string` \| `number`

Defined in: [src/resources/topology/index.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L28)

Native resource identifier or guest VMID.

***

### type

> **type**: `string`

Defined in: [src/resources/topology/index.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L27)

Native graph resource type.
