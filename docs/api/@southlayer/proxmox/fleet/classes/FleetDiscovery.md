# Class: FleetDiscovery

Defined in: [src/resources/fleet/discovery.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/discovery.ts#L6)

Qualified resource discovery and explicit guest lookup.

## Constructors

### Constructor

> **new FleetDiscovery**(`fleet`, `type`): `FleetDiscovery`

Defined in: [src/resources/fleet/discovery.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/discovery.ts#L8)

Retains registry/type without contacting any cluster.

#### Parameters

##### fleet

[`ProxmoxFleet`](ProxmoxFleet.md)

##### type

[`FleetResourceType`](../type-aliases/FleetResourceType.md)

#### Returns

`FleetDiscovery`

## Methods

### list()

> **list**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterResource`](../../interfaces/ClusterResource.md)[]\>[]\>

Defined in: [src/resources/fleet/discovery.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/discovery.ts#L13)

Collects ACL-visible native aggregate records; failed clusters remain explicit observations.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterResource`](../../interfaces/ClusterResource.md)[]\>[]\>
