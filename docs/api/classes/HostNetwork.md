# Class: HostNetwork

Defined in: [src/resources/nodes/network.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L44)

Explicit host network management. Applying changes can disconnect the node's management interface.

## Constructors

### Constructor

> **new HostNetwork**(`scope`, `node`): `HostNetwork`

Defined in: [src/resources/nodes/network.ts:46](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L46)

Retains validated node and shared scope without network activity.

#### Parameters

##### scope

`NetworkScope`

##### node

`string`

#### Returns

`HostNetwork`

## Methods

### apply()

> **apply**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/nodes/network.ts:102](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L102)

Explicitly reloads host networking. May disconnect management access; arrange out-of-band recovery.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

The verified native reload UPID; never an implicit restart on configuration writes.

---

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/nodes/network.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L83)

Explicitly stages native network configuration; does not reload it or restart networking.

#### Parameters

##### config

[`HostNetworkConfiguration`](../interfaces/HostNetworkConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### get()

> **get**(`iface`): [`HostNetworkInterface`](HostNetworkInterface.md)

Defined in: [src/resources/nodes/network.ts:61](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L61)

Creates a lazy interface handle without proving remote existence.

#### Parameters

##### iface

`string`

#### Returns

[`HostNetworkInterface`](HostNetworkInterface.md)

---

### list()

> **list**(`options?`): `Promise`\<[`HostNetworkInfo`](../interfaces/HostNetworkInfo.md)[]\>

Defined in: [src/resources/nodes/network.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L53)

Lists native interfaces; default discovery is ACL filtered and has no fabricated pagination.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`HostNetworkInfo`](../interfaces/HostNetworkInfo.md)[]\>

---

### pending()

> **pending**(`options?`): `Promise`\<[`HostNetworkPending`](../interfaces/HostNetworkPending.md)\>

Defined in: [src/resources/nodes/network.ts:69](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L69)

Reads desired interfaces plus native changes metadata from the complete response envelope.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`HostNetworkPending`](../interfaces/HostNetworkPending.md)\>

---

### revertPending()

> **revertPending**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/nodes/network.ts:110](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L110)

Explicitly discards all pending host network changes, including other callers' changes.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
