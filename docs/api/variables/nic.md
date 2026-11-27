# Variable: nic

> `const` **nic**: `object`

Defined in: [src/resources/qemu/devices.ts:205](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/devices.ts#L205)

Common NIC slot helpers; other verified models use ordinary typed objects.

## Type Declaration

### e1000()

> **e1000**(`index`, `config?`): [`NetworkEntry`](../interfaces/NetworkEntry.md)

Selects e1000 for guests without VirtIO drivers.

#### Parameters

##### index

`number`

##### config?

`Omit`\<[`NetworkInterfaceConfig`](../interfaces/NetworkInterfaceConfig.md), `"model"`\> = `{}`

#### Returns

[`NetworkEntry`](../interfaces/NetworkEntry.md)

### virtio()

> **virtio**(`index`, `config?`): [`NetworkEntry`](../interfaces/NetworkEntry.md)

Selects VirtIO and validates a NIC configuration snapshot.

#### Parameters

##### index

`number`

##### config?

`Omit`\<[`NetworkInterfaceConfig`](../interfaces/NetworkInterfaceConfig.md), `"model"`\> = `{}`

#### Returns

[`NetworkEntry`](../interfaces/NetworkEntry.md)
