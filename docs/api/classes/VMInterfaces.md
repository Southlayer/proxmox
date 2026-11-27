# Class: VMInterfaces

Defined in: [src/resources/qemu/interfaces.ts:11](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/interfaces.ts#L11)

Lazy NIC access; creating handles never reads VM configuration.

## Constructors

### Constructor

> **new VMInterfaces**(`scope`): `VMInterfaces`

Defined in: [src/resources/qemu/interfaces.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/interfaces.ts#L13)

Creates an inert VM scope.

#### Parameters

##### scope

`VmScope`

#### Returns

`VMInterfaces`

## Methods

### get()

> **get**(`index`): [`VMNetworkInterface`](VMNetworkInterface.md)

Defined in: [src/resources/qemu/interfaces.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/interfaces.ts#L15)

Returns a validated net0–net31 handle without checking remote existence.

#### Parameters

##### index

`number`

#### Returns

[`VMNetworkInterface`](VMNetworkInterface.md)
