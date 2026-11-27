# Variable: cpu

> `const` **cpu**: `object`

Defined in: [src/resources/qemu/builder.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/builder.ts#L40)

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
