# Class: Nodes

Defined in: [src/resources/nodes/nodes.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L63)

Cluster node collection; listing is explicit and handles do not perform I/O.

## Constructors

### Constructor

> **new Nodes**(`raw`, `getTasks`): `Nodes`

Defined in: [src/resources/nodes/nodes.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L69)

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

Defined in: [src/resources/nodes/nodes.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L87)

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

Defined in: [src/resources/nodes/nodes.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L78)

Lists nodes; utilization is ACL-sensitive and offline data may be missing.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md)[]\>

Typed native node entries.
