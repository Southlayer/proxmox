# Class: FleetInventory

Defined in: [src/resources/fleet/inventory.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L19)

Additional Fleet collections use existing verified resources without speculative aggregate endpoints.

## Constructors

### Constructor

> **new FleetInventory**(`fleet`): `FleetInventory`

Defined in: [src/resources/fleet/inventory.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L21)

Saves the inert application registry.

#### Parameters

##### fleet

[`ProxmoxFleet`](ProxmoxFleet.md)

#### Returns

`FleetInventory`

## Methods

### capabilities()

> **capabilities**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`NodeInventory`](../type-aliases/NodeInventory.md)\<`Record`\<`string`, `unknown`\>[]\>[]\>[]\>

Defined in: [src/resources/fleet/inventory.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L73)

Lists native node capability observations; missing permissions remain explicit failures.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`NodeInventory`](../type-aliases/NodeInventory.md)\<`Record`\<`string`, `unknown`\>[]\>[]\>[]\>

***

### images()

> **images**(`scope`, `options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ImageDescriptor`](../../interfaces/ImageDescriptor.md)[]\>[]\>

Defined in: [src/resources/fleet/inventory.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L30)

Lists native image content on an explicitly requested node/storage across selected clusters.

#### Parameters

##### scope

`Omit`\<[`ImageCatalogOptions`](../../interfaces/ImageCatalogOptions.md), `"signal"`\>

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ImageDescriptor`](../../interfaces/ImageDescriptor.md)[]\>[]\>

***

### networks()

> **networks**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`NodeInventory`](../type-aliases/NodeInventory.md)\<[`HostNetworkInfo`](../../interfaces/HostNetworkInfo.md)[]\>[]\>[]\>

Defined in: [src/resources/fleet/inventory.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L66)

Lists native host interfaces per node with bounded concurrency and explicit partial results.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`NodeInventory`](../type-aliases/NodeInventory.md)\<[`HostNetworkInfo`](../../interfaces/HostNetworkInfo.md)[]\>[]\>[]\>

***

### pools()

> **pools**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<`Record`\<`string`, `unknown`\>[]\>[]\>

Defined in: [src/resources/fleet/inventory.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L40)

Lists native resource pools per cluster.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<`Record`\<`string`, `unknown`\>[]\>[]\>

***

### sdn()

> **sdn**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<\{ `controllers`: [`SDNRecord`](../../interfaces/SDNRecord.md)[]; `ipam`: [`SDNRecord`](../../interfaces/SDNRecord.md)[]; `vnets`: [`SDNRecord`](../../interfaces/SDNRecord.md)[]; `zones`: [`SDNRecord`](../../interfaces/SDNRecord.md)[]; \}\>[]\>

Defined in: [src/resources/fleet/inventory.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L54)

Lists native SDN configuration explicitly, retaining family boundaries.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<\{ `controllers`: [`SDNRecord`](../../interfaces/SDNRecord.md)[]; `ipam`: [`SDNRecord`](../../interfaces/SDNRecord.md)[]; `vnets`: [`SDNRecord`](../../interfaces/SDNRecord.md)[]; `zones`: [`SDNRecord`](../../interfaces/SDNRecord.md)[]; \}\>[]\>

***

### tasks()

> **tasks**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`TaskEntry`](../../interfaces/TaskEntry.md)[]\>[]\>

Defined in: [src/resources/fleet/inventory.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L47)

Lists cluster native task history, not an SDK job database.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`TaskEntry`](../../interfaces/TaskEntry.md)[]\>[]\>

***

### templates()

> **templates**(`options?`): `Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`TemplateDescriptor`](../../interfaces/TemplateDescriptor.md)[]\>[]\>

Defined in: [src/resources/fleet/inventory.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/inventory.ts#L23)

Lists compute templates through native aggregate flags, preserving outer cluster identities.

#### Parameters

##### options?

[`FleetOptions`](../../interfaces/FleetOptions.md) = `{}`

#### Returns

`Promise`\<[`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`TemplateDescriptor`](../../interfaces/TemplateDescriptor.md)[]\>[]\>
