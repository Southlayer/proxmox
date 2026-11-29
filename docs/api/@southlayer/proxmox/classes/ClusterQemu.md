# Class: ClusterQemu

Defined in: [src/resources/qemu/collection.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L112)

Fresh cluster-wide QEMU discovery; never caches node placement across migrations.

## Constructors

### Constructor

> **new ClusterQemu**(`cluster`, `forNode`): `ClusterQemu`

Defined in: [src/resources/qemu/collection.ts:114](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L114)

Stores lazy resolvers; construction does not instantiate network sessions or resources.

#### Parameters

##### cluster

() => [`Cluster`](Cluster.md)

##### forNode

(`node`) => [`Qemu`](Qemu.md)

#### Returns

`ClusterQemu`

## Methods

### find()

> **find**(`vmid`, `options?`): `Promise`\<[`VirtualMachine`](VirtualMachine.md) \| `undefined`\>

Defined in: [src/resources/qemu/collection.ts:131](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L131)

Resolves a current node on demand; undefined means absent from ACL-filtered discovery.
Saved handles can stale after migration; call find again to resolve their location.

#### Parameters

##### vmid

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VirtualMachine`](VirtualMachine.md) \| `undefined`\>

***

### list()

> **list**(`options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Defined in: [src/resources/qemu/collection.ts:119](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L119)

Lists only visible QEMU resources, excluding LXC entries.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>
