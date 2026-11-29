# Class: ProxmoxFleet

Defined in: [src/resources/fleet/index.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L42)

Inert application registry; supplied clients remain caller-owned unless explicitly transferred.

## Constructors

### Constructor

> **new ProxmoxFleet**(`concurrency?`, `id?`): `ProxmoxFleet`

Defined in: [src/resources/fleet/index.ts:333](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L333)

Validates bounded cluster concurrency; performs no network operations.

#### Parameters

##### concurrency?

`number` = `4`

##### id?

`string` = `...`

Stable application Fleet identity; default random per registry.

#### Returns

`ProxmoxFleet`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/fleet/index.ts:335](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L335)

Stable application Fleet identity; default random per registry.

## Accessors

### clusters

#### Get Signature

> **get** **clusters**(): `ProxmoxFleet`

Defined in: [src/resources/fleet/index.ts:206](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L206)

Registry namespace; get(id) returns the existing caller client.

##### Returns

`ProxmoxFleet`

***

### events

#### Get Signature

> **get** **events**(): [`InfrastructureEvents`](../../events/classes/InfrastructureEvents.md)

Defined in: [src/resources/fleet/index.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L63)

Constructs an explicit polling source; creating it never starts observation.

##### Returns

[`InfrastructureEvents`](../../events/classes/InfrastructureEvents.md)

***

### inventory

#### Get Signature

> **get** **inventory**(): [`FleetInventory`](FleetInventory.md)

Defined in: [src/resources/fleet/index.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L58)

Additional native inventories; construction starts no I/O.

##### Returns

[`FleetInventory`](FleetInventory.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): `object`

Defined in: [src/resources/fleet/index.ts:228](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L228)

ACL-filtered qualified container discovery.

##### Returns

###### find

> **find**: (`identity`, `options`) => `Promise`\<[`Container`](../../classes/Container.md) \| `undefined`\>

Resolves only the explicitly selected cluster, preserving container handle types.

###### Parameters

###### identity

###### cluster

`string`

Cluster identity.

###### vmid

`number`

VMID.

###### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

###### Returns

`Promise`\<[`Container`](../../classes/Container.md) \| `undefined`\>

###### list

> **list**: (`options`) => `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterResource`](../../interfaces/ClusterResource.md)[]\>[]\>

Lists cluster-qualified native container observations.

###### Parameters

###### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

###### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterResource`](../../interfaces/ClusterResource.md)[]\>[]\>

***

### metrics

#### Get Signature

> **get** **metrics**(): [`FleetMetrics`](FleetMetrics.md)

Defined in: [src/resources/fleet/index.ts:255](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L255)

Explicit capacity-derived metrics; source timestamps and missing observations remain visible.

##### Returns

[`FleetMetrics`](FleetMetrics.md)

***

### nodes

#### Get Signature

> **get** **nodes**(): [`FleetDiscovery`](FleetDiscovery.md)

Defined in: [src/resources/fleet/index.ts:245](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L245)

Native aggregate node discovery.

##### Returns

[`FleetDiscovery`](FleetDiscovery.md)

***

### placement

#### Get Signature

> **get** **placement**(): [`FleetPlacement`](FleetPlacement.md)

Defined in: [src/resources/fleet/index.ts:317](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L317)

Cross-cluster planner, created lazily without observations.

##### Returns

[`FleetPlacement`](FleetPlacement.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): `object`

Defined in: [src/resources/fleet/index.ts:211](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L211)

ACL-filtered qualified QEMU discovery.

##### Returns

###### find

> **find**: (`identity`, `options`) => `Promise`\<[`VirtualMachine`](../../classes/VirtualMachine.md) \| `undefined`\>

Resolves only the explicitly selected cluster, preserving VM handle types.

###### Parameters

###### identity

###### cluster

`string`

Cluster identity.

###### vmid

`number`

VMID.

###### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

###### Returns

`Promise`\<[`VirtualMachine`](../../classes/VirtualMachine.md) \| `undefined`\>

###### list

> **list**: (`options`) => `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterResource`](../../interfaces/ClusterResource.md)[]\>[]\>

Lists cluster-qualified native QEMU observations.

###### Parameters

###### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

###### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterResource`](../../interfaces/ClusterResource.md)[]\>[]\>

***

### storage

#### Get Signature

> **get** **storage**(): [`FleetDiscovery`](FleetDiscovery.md)

Defined in: [src/resources/fleet/index.ts:250](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L250)

Native aggregate storage discovery; shared entries remain qualified rather than blindly summed.

##### Returns

[`FleetDiscovery`](FleetDiscovery.md)

***

### topology

#### Get Signature

> **get** **topology**(): `object`

Defined in: [src/resources/fleet/index.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L115)

Explicit aggregate topology collection; unavailable clusters remain partial-graph warnings.

##### Returns

###### get

> **get**: (`options`) => `Promise`\<[`InfrastructureTopology`](../../topology/classes/InfrastructureTopology.md)\>

Collects only native observed aggregate placement relationships.

###### Parameters

###### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) & [`TopologyDiscoveryOptions`](../../topology/interfaces/TopologyDiscoveryOptions.md) = `{}`

###### Returns

`Promise`\<[`InfrastructureTopology`](../../topology/classes/InfrastructureTopology.md)\>

## Methods

### capacity()

> **capacity**(`options?`): `Promise`\<\{ `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>[]; `regions`: `object`[]; `snapshot`: \{ `nodes`: `object`[]; `warnings`: `string`[]; \}; `totals`: [`CapacityTotals`](../../capacity/interfaces/CapacityTotals.md); \}\>

Defined in: [src/resources/fleet/index.ts:260](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L260)

Collects all selected administrative nodes, including nodes excluded from placement.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<\{ `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>[]; `regions`: `object`[]; `snapshot`: \{ `nodes`: `object`[]; `warnings`: `string`[]; \}; `totals`: [`CapacityTotals`](../../capacity/interfaces/CapacityTotals.md); \}\>

***

### capacityProvider()

> **capacityProvider**(`id`): [`CapacityProvider`](../../interfaces/CapacityProvider.md)

Defined in: [src/resources/fleet/index.ts:378](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L378)

Resolves the registered evidence provider or an inert native default. No collection is performed.

#### Parameters

##### id

`string`

#### Returns

[`CapacityProvider`](../../interfaces/CapacityProvider.md)

***

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [src/resources/fleet/index.ts:524](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L524)

Aborts local fleet reads and closes only explicitly owned clients.

#### Returns

`Promise`\<`void`\>

***

### configure()

> **configure**(`id`, `metadata`): `void`

Defined in: [src/resources/fleet/index.ts:385](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L385)

Updates metadata defensively; ownership transfer is not an implicit metadata operation.

#### Parameters

##### id

`string`

##### metadata

`Omit`\<[`FleetRegistration`](../../interfaces/FleetRegistration.md), `"owned"`\>

#### Returns

`void`

***

### get()

> **get**(`id`): [`ProxmoxClient`](../../classes/ProxmoxClient.md)

Defined in: [src/resources/fleet/index.ts:398](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L398)

Returns the caller's original cluster client for ordinary administrative operations.

#### Parameters

##### id

`string`

#### Returns

[`ProxmoxClient`](../../classes/ProxmoxClient.md)

***

### list()

> **list**(): `object`[]

Defined in: [src/resources/fleet/index.ts:402](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L402)

Returns defensive metadata snapshots without exposing client credentials.

#### Returns

`object`[]

***

### observe()

> **observe**\<`T`\>(`read`, `options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<`T`\>[]\>

Defined in: [src/resources/fleet/index.ts:419](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L419)

Executes one explicit read callback per selected cluster with bounded concurrency and safe partial failures. No writes are retried.

#### Type Parameters

##### T

`T`

#### Parameters

##### read

(`client`, `options`, `cluster`) => `Promise`\<`T`\>

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<`T`\>[]\>

***

### register()

> **register**(`id`, `client`, `metadata?`): `void`

Defined in: [src/resources/fleet/index.ts:349](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L349)

Registers one stable identity without contacting or authenticating the cluster.

#### Parameters

##### id

`string`

##### client

[`ProxmoxClient`](../../classes/ProxmoxClient.md)

##### metadata?

[`FleetRegistration`](../../interfaces/FleetRegistration.md) = `{}`

#### Returns

`void`

***

### remove()

> **remove**(`id`): [`ProxmoxClient`](../../classes/ProxmoxClient.md)

Defined in: [src/resources/fleet/index.ts:413](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L413)

Removes a registration, returning its client and transferring any owned lifecycle back to caller. Existing reads retain their snapshot.

#### Parameters

##### id

`string`

#### Returns

[`ProxmoxClient`](../../classes/ProxmoxClient.md)

***

### setCapacityProvider()

> **setCapacityProvider**(`id`, `provider`): `void`

Defined in: [src/resources/fleet/index.ts:368](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L368)

Installs a caller-owned capacity evidence provider; no snapshot or remote mutation is performed.

#### Parameters

##### id

`string`

##### provider

[`CapacityProvider`](../../interfaces/CapacityProvider.md)

#### Returns

`void`

***

### status()

> **status**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterStatus`](../../interfaces/ClusterStatus.md)[]\>[]\>

Defined in: [src/resources/fleet/index.ts:517](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L517)

Observes cluster membership/quorum independently; an unreachable cluster is reported explicitly.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterStatus`](../../interfaces/ClusterStatus.md)[]\>[]\>

***

### toJSON()

> **toJSON**(): `object`

Defined in: [src/resources/fleet/index.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L44)

Safe automatic serialization without credentials, transport state or registered client objects.

#### Returns

`object`

##### closed

> **closed**: `boolean`

##### clusters

> **clusters**: `number`

##### id

> **id**: `string`

##### type

> **type**: `string` = `"ProxmoxFleet"`
