# Variable: memory

> `const` **memory**: `object`

Defined in: [src/resources/qemu/units.ts:59](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/units.ts#L59)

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
