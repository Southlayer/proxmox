# Class: InfrastructureTopology

Defined in: [src/resources/topology/index.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L25)

Immutable snapshot graph; impact is potential dependency reachability, never outage prediction.

## Constructors

### Constructor

> **new InfrastructureTopology**(`nodes`, `edges`, `warnings?`): `InfrastructureTopology`

Defined in: [src/resources/topology/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L29)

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

Defined in: [src/resources/topology/index.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L58)

Traverses dependency direction with bounded visited state and cycle protection.

#### Parameters

##### id

`string`

#### Returns

[`TopologyNode`](../interfaces/TopologyNode.md)[]

***

### filter()

> **filter**(`predicate`): `InfrastructureTopology`

Defined in: [src/resources/topology/index.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L66)

Returns an induced subgraph; removes edges whose endpoints were filtered out.

#### Parameters

##### predicate

(`node`) => `boolean`

#### Returns

`InfrastructureTopology`

***

### impact()

> **impact**(`id`): [`TopologyNode`](../interfaces/TopologyNode.md)[]

Defined in: [src/resources/topology/index.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L62)

Traverses reverse dependencies for potential maintenance impact, not guaranteed outages.

#### Parameters

##### id

`string`

#### Returns

[`TopologyNode`](../interfaces/TopologyNode.md)[]

***

### toJSON()

> **toJSON**(): `object`

Defined in: [src/resources/topology/index.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L50)

Returns a defensive JSON-compatible graph and partial-observation diagnostics.

#### Returns

`object`

##### edges

> **edges**: readonly [`TopologyEdge`](../interfaces/TopologyEdge.md)[]

##### nodes

> **nodes**: readonly [`TopologyNode`](../interfaces/TopologyNode.md)[]

##### warnings

> **warnings**: `string`[]
