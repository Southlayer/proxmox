# Class: VMNetworkInterface

Defined in: [src/resources/qemu/interfaces.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/interfaces.ts#L22)

Complete native NIC field management; no SDN/firewall control-plane changes are implicit.

## Properties

### index

> `readonly` **index**: `number`

Defined in: [src/resources/qemu/interfaces.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/interfaces.ts#L29)

Zero-based interface index.

## Methods

### add()

> **add**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/interfaces.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/interfaces.ts#L38)

Adds only to a vacant desired-config slot, guarded by the server digest.

#### Parameters

##### config

[`NetworkInterfaceConfig`](../interfaces/NetworkInterfaceConfig.md)

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### remove()

> **remove**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/interfaces.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/interfaces.ts#L61)

Removes the NIC configuration; may hot-unplug networking, never changes host bridges.

#### Parameters

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/interfaces.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/interfaces.ts#L50)

Replaces the complete NIC compound field. Supply all properties to retain them;
omitted properties use native defaults. May hotplug/disconnect networking.

#### Parameters

##### config

[`NetworkInterfaceConfig`](../interfaces/NetworkInterfaceConfig.md)

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>
