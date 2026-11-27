# Function: storageBytes()

> **storageBytes**(`size`): `number`

Defined in: [src/resources/qemu/units.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/units.ts#L27)

Converts a positive size to exact safe integer bytes; rejects signs, exponents and fractional bytes.

## Parameters

### size

`` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

Case-sensitive explicit unit, e.g. 32GiB, 32G or 32GB (decimal).

## Returns

`number`

## Throws

When units, precision or range are invalid.
