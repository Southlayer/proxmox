# Interface: LXCConfiguration

Defined in: [src/resources/lxc/config-resource.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L27)

Native configuration with known scalar types and preserved future fields.

## Extends

- `Readonly`\<`Record`\<`string`, `unknown`\>\>

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L31)

Native configured core count.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/lxc/config-resource.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L28)

Config SHA-1 digest.

***

### hostname?

> `optional` **hostname?**: `string`

Defined in: [src/resources/lxc/config-resource.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L32)

Native hostname.

***

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L29)

Native configured memory limit in MiB.

***

### swap?

> `optional` **swap?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L30)

Native configured swap in MiB.
