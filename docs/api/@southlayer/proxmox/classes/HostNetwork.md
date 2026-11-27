# Class: HostNetwork

Defined in: [src/resources/nodes/network.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L44)

Explicit host network management. Applying changes can disconnect the node's management interface.

## Methods

### apply()

> **apply**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/nodes/network.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L104)

Explicitly reloads host networking. May disconnect management access; arrange out-of-band recovery.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

The verified native reload UPID; never an implicit restart on configuration writes.

***

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/nodes/network.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L85)

Explicitly stages native network configuration; does not reload it or restart networking.

#### Parameters

##### config

[`HostNetworkConfiguration`](../interfaces/HostNetworkConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`iface`): [`HostNetworkInterface`](HostNetworkInterface.md)

Defined in: [src/resources/nodes/network.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L63)

Creates a lazy interface handle without proving remote existence.

#### Parameters

##### iface

`string`

#### Returns

[`HostNetworkInterface`](HostNetworkInterface.md)

***

### list()

> **list**(`options?`): `Promise`\<[`HostNetworkInfo`](../interfaces/HostNetworkInfo.md)[]\>

Defined in: [src/resources/nodes/network.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L55)

Lists native interfaces; default discovery is ACL filtered and has no fabricated pagination.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`HostNetworkInfo`](../interfaces/HostNetworkInfo.md)[]\>

***

### pending()

> **pending**(`options?`): `Promise`\<[`HostNetworkPending`](../interfaces/HostNetworkPending.md)\>

Defined in: [src/resources/nodes/network.ts:71](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L71)

Reads desired interfaces plus native changes metadata from the complete response envelope.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`HostNetworkPending`](../interfaces/HostNetworkPending.md)\>

***

### revertPending()

> **revertPending**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/nodes/network.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L112)

Explicitly discards all pending host network changes, including other callers' changes.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
