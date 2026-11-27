# Variable: cpu

> `const` **cpu**: `object`

Defined in: [src/resources/qemu/builder.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L40)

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
