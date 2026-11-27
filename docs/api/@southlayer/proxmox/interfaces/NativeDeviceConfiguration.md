# Interface: NativeDeviceConfiguration

Defined in: [src/resources/qemu/types.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L95)

Lossless device compound with conservative atom decoding for supported native formats.

## Properties

### properties

> **properties**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/qemu/types.ts:99](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L99)

Named native atoms; unknown names are preserved, never assigned inferred defaults.

***

### raw

> **raw**: `string`

Defined in: [src/resources/qemu/types.ts:101](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L101)

Exact native property string, authoritative for unfamiliar formats.

***

### value?

> `optional` **value?**: `string`

Defined in: [src/resources/qemu/types.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L97)

Bare default-key value (usually a volume/model), absent for aliased or unknown quoting.
