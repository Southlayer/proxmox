# Class: VMNetworkInterface

Defined in: [src/resources/qemu/interfaces.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L20)

Complete native NIC field management; no SDN/firewall control-plane changes are implicit.

## Constructors

### Constructor

> **new VMNetworkInterface**(`scope`, `index`): `VMNetworkInterface`

Defined in: [src/resources/qemu/interfaces.ts:23](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L23)

Validates a local NIC slot; no I/O.

#### Parameters

##### scope

`VmScope`

##### index

`number`

Zero-based interface index.

#### Returns

`VMNetworkInterface`

## Properties

### index

> `readonly` **index**: `number`

Defined in: [src/resources/qemu/interfaces.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L25)

Zero-based interface index.

## Methods

### add()

> **add**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/interfaces.ts:34](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L34)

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

Defined in: [src/resources/qemu/interfaces.ts:57](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L57)

Removes the NIC configuration; may hot-unplug networking, never changes host bridges.

#### Parameters

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/interfaces.ts:46](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L46)

Replaces the complete NIC compound field. Supply all properties to retain them;
omitted properties use native defaults. May hotplug/disconnect networking.

#### Parameters

##### config

[`NetworkInterfaceConfig`](../interfaces/NetworkInterfaceConfig.md)

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>
