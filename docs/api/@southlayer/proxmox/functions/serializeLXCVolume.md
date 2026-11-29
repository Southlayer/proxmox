# Function: serializeLXCVolume()

> **serializeLXCVolume**(`config`, `root?`): `string`

Defined in: [src/resources/lxc/devices.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L104)

Serializes rootfs or mpN volume configuration; rootfs rejects mount-only options.

## Parameters

### config

[`LXCVolume`](../interfaces/LXCVolume.md)

### root?

`boolean` = `false`

## Returns

`string`
