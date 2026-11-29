# Interface: ISISControllerConfiguration

Defined in: [src/resources/sdn/controllers.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L63)

Native IS-IS creation identity without broadening existing BGP/EVPN configuration aliases.

## Extends

- [`ISISControllerSettings`](ISISControllerSettings.md)

## Properties

### id

> **id**: `string`

Defined in: [src/resources/sdn/controllers.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L64)

Native controller identifier.

***

### isis-domain

> **isis-domain**: `string`

Defined in: [src/resources/sdn/controllers.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L57)

Native domain identifier.

#### Inherited from

[`ISISControllerSettings`](ISISControllerSettings.md).[`isis-domain`](ISISControllerSettings.md#isis-domain)

***

### isis-ifaces

> **isis-ifaces**: readonly `string`[]

Defined in: [src/resources/sdn/controllers.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L59)

Explicit host interfaces, serialized to the native comma-separated list.

#### Inherited from

[`ISISControllerSettings`](ISISControllerSettings.md).[`isis-ifaces`](ISISControllerSettings.md#isis-ifaces)

***

### isis-net

> **isis-net**: `string`

Defined in: [src/resources/sdn/controllers.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L58)

Native Network Entity Title, hexadecimal dotted groups.

#### Inherited from

[`ISISControllerSettings`](ISISControllerSettings.md).[`isis-net`](ISISControllerSettings.md#isis-net)

***

### loopback?

> `optional` **loopback?**: `string`

Defined in: [src/resources/sdn/controllers.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L60)

Optional native loopback interface.

#### Inherited from

[`ISISControllerSettings`](ISISControllerSettings.md).[`loopback`](ISISControllerSettings.md#loopback)

***

### node

> **node**: `string`

Defined in: [src/resources/sdn/controllers.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L56)

Node where this protocol configuration is generated.

#### Inherited from

[`ISISControllerSettings`](ISISControllerSettings.md).[`node`](ISISControllerSettings.md#node)

***

### type

> **type**: `"isis"`

Defined in: [src/resources/sdn/controllers.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L55)

Native controller discriminator.

#### Inherited from

[`ISISControllerSettings`](ISISControllerSettings.md).[`type`](ISISControllerSettings.md#type)
