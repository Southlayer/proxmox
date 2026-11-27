# Class: VMInterfaces

Defined in: [src/resources/qemu/interfaces.ts:11](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L11)

Lazy NIC access; creating handles never reads VM configuration.

## Constructors

### Constructor

> **new VMInterfaces**(`scope`): `VMInterfaces`

Defined in: [src/resources/qemu/interfaces.ts:13](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L13)

Creates an inert VM scope.

#### Parameters

##### scope

`VmScope`

#### Returns

`VMInterfaces`

## Methods

### get()

> **get**(`index`): [`VMNetworkInterface`](VMNetworkInterface.md)

Defined in: [src/resources/qemu/interfaces.ts:15](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/interfaces.ts#L15)

Returns a validated net0–net31 handle without checking remote existence.

#### Parameters

##### index

`number`

#### Returns

[`VMNetworkInterface`](VMNetworkInterface.md)
