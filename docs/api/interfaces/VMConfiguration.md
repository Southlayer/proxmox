# Interface: VMConfiguration

Defined in: [src/resources/qemu/types.ts:58](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L58)

Native configuration response; unknown fields remain available without unsafe assertions.

## Properties

### agent?

> `optional` **agent?**: `string`

Defined in: [src/resources/qemu/types.ts:76](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L76)

Lossless guest-agent configuration; legacy flags normalize to text 0/1.

***

### balloon?

> `optional` **balloon?**: `number`

Defined in: [src/resources/qemu/types.ts:66](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L66)

Balloon minimum in MiB; zero disables ballooning.

***

### bios?

> `optional` **bios?**: `string`

Defined in: [src/resources/qemu/types.ts:68](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L68)

Native BIOS value, including future firmware names.

***

### boot?

> `optional` **boot?**: `string`

Defined in: [src/resources/qemu/types.ts:72](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L72)

Lossless native boot order/property string.

***

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/qemu/types.ts:62](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L62)

Cores per socket, when explicitly configured.

***

### cpu?

> `optional` **cpu?**: `string`

Defined in: [src/resources/qemu/types.ts:60](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L60)

CPU model/property string; no model is assumed when absent.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/qemu/types.ts:86](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L86)

SHA1 configuration digest, when supplied by the server.

***

### disks

> **disks**: `Readonly`\<`Record`\<`string`, `NativeDeviceConfiguration`\>\>

Defined in: [src/resources/qemu/types.ts:82](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L82)

Present disk slots, including unused and firmware disks.

***

### interfaces

> **interfaces**: `Readonly`\<`Record`\<`string`, `NativeDeviceConfiguration`\>\>

Defined in: [src/resources/qemu/types.ts:84](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L84)

Present netN fields; property values retain native string representations.

***

### machine?

> `optional` **machine?**: `string`

Defined in: [src/resources/qemu/types.ts:70](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L70)

Native machine model/property string.

***

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/qemu/types.ts:90](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L90)

RAM in MiB, when configured.

***

### name?

> `optional` **name?**: `string`

Defined in: [src/resources/qemu/types.ts:88](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L88)

Guest name, when configured.

***

### numa?

> `optional` **numa?**: `boolean`

Defined in: [src/resources/qemu/types.ts:74](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L74)

NUMA flag, without an invented default.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/qemu/types.ts:92](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L92)

All native fields, including sensitive descriptions; not automatically logged.

***

### sockets?

> `optional` **sockets?**: `number`

Defined in: [src/resources/qemu/types.ts:64](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L64)

Socket count, when explicitly configured.

***

### startup?

> `optional` **startup?**: `string`

Defined in: [src/resources/qemu/types.ts:80](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L80)

Native startup property string, in seconds.

***

### tags?

> `optional` **tags?**: `string`

Defined in: [src/resources/qemu/types.ts:78](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L78)

Native tag list.
