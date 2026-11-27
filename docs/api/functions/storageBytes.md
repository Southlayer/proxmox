# Function: storageBytes()

> **storageBytes**(`size`): `number`

Defined in: [src/resources/qemu/units.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/units.ts#L27)

Converts a positive size to exact safe integer bytes; rejects signs, exponents and fractional bytes.

## Parameters

### size

`` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

Case-sensitive explicit unit, e.g. 32GiB, 32G or 32GB (decimal).

## Returns

`number`

## Throws

When units, precision or range are invalid.
