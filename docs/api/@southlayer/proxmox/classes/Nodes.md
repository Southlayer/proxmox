# Class: Nodes

Defined in: [src/resources/nodes/nodes.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L60)

Cluster node collection; listing is explicit and handles do not perform I/O.

## Constructors

### Constructor

> **new Nodes**(`raw`, `getTasks`): `Nodes`

Defined in: [src/resources/nodes/nodes.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L66)

Creates an inert collection.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

Shared authenticated native access.

##### getTasks

() => [`Tasks`](Tasks.md)

Lazy client-local task resolver; never called by listing.

#### Returns

`Nodes`

## Methods

### get()

> **get**(`name`): [`Node`](Node.md)

Defined in: [src/resources/nodes/nodes.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L84)

Creates a node-scoped handle synchronously, without validating remote existence.

#### Parameters

##### name

`string`

Cluster node name.

#### Returns

[`Node`](Node.md)

Small node handle; never cached without bound.

#### Throws

For invalid node names.

***

### list()

> **list**(`options?`): `Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md)[]\>

Defined in: [src/resources/nodes/nodes.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L75)

Lists nodes; utilization is ACL-sensitive and offline data may be missing.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md)[]\>

Typed native node entries.
