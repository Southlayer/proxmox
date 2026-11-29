# Variable: cpu

> `const` **cpu**: `object`

Defined in: [src/resources/qemu/builder.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L49)

Common CPU configurations; pure value helpers without host feature detection.

## Type Declaration

### host()

> **host**(`cores`, `sockets?`): [`CPUConfig`](../interfaces/CPUConfig.md)

Uses the host CPU model; migration compatibility is the application's responsibility.

#### Parameters

##### cores

`number`

##### sockets?

`number` = `1`

#### Returns

[`CPUConfig`](../interfaces/CPUConfig.md)
