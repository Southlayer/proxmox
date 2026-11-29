# Class: ClusterLXC

Defined in: [src/resources/lxc/collection.ts:96](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L96)

Cluster discovery without a migration-sensitive placement cache.

## Methods

### find()

> **find**(`vmid`, `options?`): `Promise`\<[`Container`](Container.md) \| `undefined`\>

Defined in: [src/resources/lxc/collection.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L109)

Resolves current placement once; undefined means absent from ACL-filtered discovery.

#### Parameters

##### vmid

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`Container`](Container.md) \| `undefined`\>

***

### list()

> **list**(`options?`): `Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>

Defined in: [src/resources/lxc/collection.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/collection.ts#L103)

Lists only ACL-visible LXC entries, excluding QEMU.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ClusterResource`](../interfaces/ClusterResource.md)[]\>
