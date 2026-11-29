# Class: ProxmoxFleet

Defined in: [src/resources/fleet/index.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L31)

Inert application registry; supplied clients remain caller-owned unless explicitly transferred.

## Constructors

### Constructor

> **new ProxmoxFleet**(`concurrency?`): `ProxmoxFleet`

Defined in: [src/resources/fleet/index.ts:170](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L170)

Validates bounded cluster concurrency; performs no network operations.

#### Parameters

##### concurrency?

`number` = `4`

#### Returns

`ProxmoxFleet`

## Accessors

### clusters

#### Get Signature

> **get** **clusters**(): `ProxmoxFleet`

Defined in: [src/resources/fleet/index.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L77)

Registry namespace; get(id) returns the existing caller client.

##### Returns

`ProxmoxFleet`

***

### events

#### Get Signature

> **get** **events**(): [`InfrastructureEvents`](../../events/classes/InfrastructureEvents.md)

Defined in: [src/resources/fleet/index.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L33)

Constructs an explicit polling source; creating it never starts observation.

##### Returns

[`InfrastructureEvents`](../../events/classes/InfrastructureEvents.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): `object`

Defined in: [src/resources/fleet/index.ts:99](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L99)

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

> **get** **metrics**(): `object`

Defined in: [src/resources/fleet/index.ts:126](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L126)

Explicit capacity-derived metrics; source timestamps and missing observations remain visible.

##### Returns

###### current

> **current**: (`options`) => `Promise`\<\{ `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>[]; `snapshot`: \{ `nodes`: `object`[]; `warnings`: `string`[]; \}; `totals`: [`CapacityTotals`](../../capacity/interfaces/CapacityTotals.md); \}\>

Collects weighted host/allocated capacity observations, not guest-memory estimates.

###### Parameters

###### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

###### Returns

`Promise`\<\{ `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>[]; `snapshot`: \{ `nodes`: `object`[]; `warnings`: `string`[]; \}; `totals`: [`CapacityTotals`](../../capacity/interfaces/CapacityTotals.md); \}\>

***

### nodes

#### Get Signature

> **get** **nodes**(): [`FleetDiscovery`](FleetDiscovery.md)

Defined in: [src/resources/fleet/index.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L116)

Native aggregate node discovery.

##### Returns

[`FleetDiscovery`](FleetDiscovery.md)

***

### placement

#### Get Signature

> **get** **placement**(): [`FleetPlacement`](FleetPlacement.md)

Defined in: [src/resources/fleet/index.ts:156](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L156)

Cross-cluster planner, created lazily without observations.

##### Returns

[`FleetPlacement`](FleetPlacement.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): `object`

Defined in: [src/resources/fleet/index.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L82)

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

Defined in: [src/resources/fleet/index.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L121)

Native aggregate storage discovery; shared entries remain qualified rather than blindly summed.

##### Returns

[`FleetDiscovery`](FleetDiscovery.md)

***

### topology

#### Get Signature

> **get** **topology**(): `object`

Defined in: [src/resources/fleet/index.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L45)

Explicit aggregate topology collection; unavailable clusters remain partial-graph warnings.

##### Returns

###### get

> **get**: (`options`) => `Promise`\<[`InfrastructureTopology`](../../topology/classes/InfrastructureTopology.md)\>

Collects only native observed aggregate placement relationships.

###### Parameters

###### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

###### Returns

`Promise`\<[`InfrastructureTopology`](../../topology/classes/InfrastructureTopology.md)\>

## Methods

### capacity()

> **capacity**(`options?`): `Promise`\<\{ `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>[]; `snapshot`: \{ `nodes`: `object`[]; `warnings`: `string`[]; \}; `totals`: [`CapacityTotals`](../../capacity/interfaces/CapacityTotals.md); \}\>

Defined in: [src/resources/fleet/index.ts:133](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L133)

Collects all selected administrative nodes, including nodes excluded from placement.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<\{ `clusters`: [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>[]; `snapshot`: \{ `nodes`: `object`[]; `warnings`: `string`[]; \}; `totals`: [`CapacityTotals`](../../capacity/interfaces/CapacityTotals.md); \}\>

***

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [src/resources/fleet/index.ts:341](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L341)

Aborts local fleet reads and closes only explicitly owned clients.

#### Returns

`Promise`\<`void`\>

***

### configure()

> **configure**(`id`, `metadata`): `void`

Defined in: [src/resources/fleet/index.ts:196](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L196)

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

Defined in: [src/resources/fleet/index.ts:209](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L209)

Returns the caller's original cluster client for ordinary administrative operations.

#### Parameters

##### id

`string`

#### Returns

[`ProxmoxClient`](../../classes/ProxmoxClient.md)

***

### list()

> **list**(): `object`[]

Defined in: [src/resources/fleet/index.ts:213](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L213)

Returns defensive metadata snapshots without exposing client credentials.

#### Returns

`object`[]

***

### observe()

> **observe**\<`T`\>(`read`, `options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<`T`\>[]\>

Defined in: [src/resources/fleet/index.ts:230](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L230)

Executes one explicit read callback per selected cluster with bounded concurrency and safe partial failures. No writes are retried.

#### Type Parameters

##### T

`T`

#### Parameters

##### read

(`client`, `options`) => `Promise`\<`T`\>

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<`T`\>[]\>

***

### register()

> **register**(`id`, `client`, `metadata?`): `void`

Defined in: [src/resources/fleet/index.ts:180](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L180)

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

Defined in: [src/resources/fleet/index.ts:224](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L224)

Removes a registration, returning its client and transferring any owned lifecycle back to caller. Existing reads retain their snapshot.

#### Parameters

##### id

`string`

#### Returns

[`ProxmoxClient`](../../classes/ProxmoxClient.md)

***

### status()

> **status**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterStatus`](../../interfaces/ClusterStatus.md)[]\>[]\>

Defined in: [src/resources/fleet/index.ts:334](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/index.ts#L334)

Observes cluster membership/quorum independently; an unreachable cluster is reported explicitly.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterStatus`](../../interfaces/ClusterStatus.md)[]\>[]\>
