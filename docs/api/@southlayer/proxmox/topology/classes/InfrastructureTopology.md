# Class: InfrastructureTopology

Defined in: [src/resources/topology/index.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L31)

Immutable snapshot graph; impact is potential dependency reachability, never outage prediction.

## Constructors

### Constructor

> **new InfrastructureTopology**(`nodes`, `edges`, `warnings?`): `InfrastructureTopology`

Defined in: [src/resources/topology/index.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L35)

Copies a finite graph and validates identities and edge endpoints.

#### Parameters

##### nodes

readonly [`TopologyNode`](../interfaces/TopologyNode.md)[]

##### edges

readonly [`TopologyEdge`](../interfaces/TopologyEdge.md)[]

##### warnings?

readonly `string`[] = `[]`

#### Returns

`InfrastructureTopology`

## Methods

### dependencies()

> **dependencies**(`id`): [`TopologyNode`](../interfaces/TopologyNode.md)[]

Defined in: [src/resources/topology/index.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L64)

Traverses dependency direction with bounded visited state and cycle protection.

#### Parameters

##### id

`string` \| [`TopologyIdentity`](../interfaces/TopologyIdentity.md)

#### Returns

[`TopologyNode`](../interfaces/TopologyNode.md)[]

***

### filter()

> **filter**(`predicate`): `InfrastructureTopology`

Defined in: [src/resources/topology/index.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L72)

Returns an induced subgraph; removes edges whose endpoints were filtered out.

#### Parameters

##### predicate

(`node`) => `boolean`

#### Returns

`InfrastructureTopology`

***

### filterEdges()

> **filterEdges**(`predicate`): `InfrastructureTopology`

Defined in: [src/resources/topology/index.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L106)

Filters relationships while preserving explicit isolated vertices and diagnostics.

#### Parameters

##### predicate

(`edge`) => `boolean`

#### Returns

`InfrastructureTopology`

***

### impact()

> **impact**(`id`): [`TopologyNode`](../interfaces/TopologyNode.md)[]

Defined in: [src/resources/topology/index.ts:68](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L68)

Traverses reverse dependencies for potential maintenance impact, not guaranteed outages.

#### Parameters

##### id

`string` \| [`TopologyIdentity`](../interfaces/TopologyIdentity.md)

#### Returns

[`TopologyNode`](../interfaces/TopologyNode.md)[]

***

### impactAnalysis()

> **impactAnalysis**(`id`): `object`

Defined in: [src/resources/topology/index.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L93)

Reports potential impact with relationship evidence, never guaranteed outage prediction.

#### Parameters

##### id

`string` \| [`TopologyIdentity`](../interfaces/TopologyIdentity.md)

#### Returns

`object`

##### edges

> **edges**: [`TopologyEdge`](../interfaces/TopologyEdge.md)[]

##### nodes

> **nodes**: [`TopologyNode`](../interfaces/TopologyNode.md)[]

##### warnings

> **warnings**: `string`[]

***

### relationships()

> **relationships**(`id`): [`TopologyEdge`](../interfaces/TopologyEdge.md)[]

Defined in: [src/resources/topology/index.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L86)

Returns incident relationships so callers can inspect native/inferred provenance.

#### Parameters

##### id

`string` \| [`TopologyIdentity`](../interfaces/TopologyIdentity.md)

#### Returns

[`TopologyEdge`](../interfaces/TopologyEdge.md)[]

***

### toJSON()

> **toJSON**(): `object`

Defined in: [src/resources/topology/index.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L56)

Returns a defensive JSON-compatible graph and partial-observation diagnostics.

#### Returns

`object`

##### edges

> **edges**: readonly [`TopologyEdge`](../interfaces/TopologyEdge.md)[]

##### nodes

> **nodes**: readonly [`TopologyNode`](../interfaces/TopologyNode.md)[]

##### warnings

> **warnings**: `string`[]
