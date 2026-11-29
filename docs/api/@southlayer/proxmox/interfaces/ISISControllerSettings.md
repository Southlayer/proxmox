# Interface: ISISControllerSettings

Defined in: [src/resources/sdn/controllers.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L54)

Native IS-IS controller; separate from OpenFabric's protocol-specific Fabric resource.

## Extended by

- [`ISISControllerConfiguration`](ISISControllerConfiguration.md)

## Properties

### isis-domain

> **isis-domain**: `string`

Defined in: [src/resources/sdn/controllers.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L57)

Native domain identifier.

***

### isis-ifaces

> **isis-ifaces**: readonly `string`[]

Defined in: [src/resources/sdn/controllers.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L59)

Explicit host interfaces, serialized to the native comma-separated list.

***

### isis-net

> **isis-net**: `string`

Defined in: [src/resources/sdn/controllers.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L58)

Native Network Entity Title, hexadecimal dotted groups.

***

### loopback?

> `optional` **loopback?**: `string`

Defined in: [src/resources/sdn/controllers.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L60)

Optional native loopback interface.

***

### node

> **node**: `string`

Defined in: [src/resources/sdn/controllers.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L56)

Node where this protocol configuration is generated.

***

### type

> **type**: `"isis"`

Defined in: [src/resources/sdn/controllers.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L55)

Native controller discriminator.
