# Class: Nodes

Defined in: [src/resources/nodes/nodes.ts:59](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/nodes.ts#L59)

Cluster node collection; listing is explicit and handles do not perform I/O.

## Constructors

### Constructor

> **new Nodes**(`raw`, `getTasks`): `Nodes`

Defined in: [src/resources/nodes/nodes.ts:65](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/nodes.ts#L65)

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

Defined in: [src/resources/nodes/nodes.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/nodes.ts#L83)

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

---

### list()

> **list**(`options?`): `Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md)[]\>

Defined in: [src/resources/nodes/nodes.ts:74](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/nodes.ts#L74)

Lists nodes; utilization is ACL-sensitive and offline data may be missing.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md)[]\>

Typed native node entries.
