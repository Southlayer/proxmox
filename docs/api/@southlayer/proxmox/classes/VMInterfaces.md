# Class: VMInterfaces

Defined in: [src/resources/qemu/interfaces.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/interfaces.ts#L11)

Lazy NIC access; creating handles never reads VM configuration.

## Methods

### get()

> **get**(`index`): [`VMNetworkInterface`](VMNetworkInterface.md)

Defined in: [src/resources/qemu/interfaces.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/interfaces.ts#L17)

Returns a validated net0–net31 handle without checking remote existence.

#### Parameters

##### index

`number`

#### Returns

[`VMNetworkInterface`](VMNetworkInterface.md)
