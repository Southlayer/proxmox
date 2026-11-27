# Variable: disk

> `const` **disk**: `object`

Defined in: [src/resources/qemu/devices.ts:173](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/devices.ts#L173)

Small disk slot helpers. Configuration is snapshotted immediately by the VM builder.

## Type Declaration

### ide()

> **ide**(`index`, `config`): [`DiskEntry`](../interfaces/DiskEntry.md)

Selects an IDE slot (0–3).

#### Parameters

##### index

`number`

##### config

[`DiskDefinition`](../type-aliases/DiskDefinition.md)

#### Returns

[`DiskEntry`](../interfaces/DiskEntry.md)

### sata()

> **sata**(`index`, `config`): [`DiskEntry`](../interfaces/DiskEntry.md)

Selects a SATA slot (0–5).

#### Parameters

##### index

`number`

##### config

[`DiskDefinition`](../type-aliases/DiskDefinition.md)

#### Returns

[`DiskEntry`](../interfaces/DiskEntry.md)

### scsi()

> **scsi**(`index`, `config`): [`DiskEntry`](../interfaces/DiskEntry.md)

Selects a SCSI slot (0–30); storage uses explicit size units.

#### Parameters

##### index

`number`

##### config

[`DiskDefinition`](../type-aliases/DiskDefinition.md)

#### Returns

[`DiskEntry`](../interfaces/DiskEntry.md)

### virtio()

> **virtio**(`index`, `config`): [`DiskEntry`](../interfaces/DiskEntry.md)

Selects a VirtIO block slot (0–15).

#### Parameters

##### index

`number`

##### config

[`DiskDefinition`](../type-aliases/DiskDefinition.md)

#### Returns

[`DiskEntry`](../interfaces/DiskEntry.md)
