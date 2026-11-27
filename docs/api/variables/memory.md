# Variable: memory

> `const` **memory**: `object`

Defined in: [src/resources/qemu/units.ts:59](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/units.ts#L59)

Native memory conversions return MiB; GiB is binary. Neither helper rounds.

## Type Declaration

### gib()

> **gib**(`value`): `number`

Converts GiB to native MiB; rejects fractional MiB rather than rounding.

#### Parameters

##### value

`number`

#### Returns

`number`

### mib()

> **mib**(`value`): `number`

Converts an explicit MiB count to native MiB.

#### Parameters

##### value

`number`

#### Returns

`number`

### size()

> **size**(`value`): `number`

Converts an explicitly suffixed size to MiB; rejects fractional MiB.

#### Parameters

##### value

`` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

#### Returns

`number`
