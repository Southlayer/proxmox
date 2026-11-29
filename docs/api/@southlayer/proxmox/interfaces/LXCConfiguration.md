# Interface: LXCConfiguration

Defined in: [src/resources/lxc/config-resource.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L13)

Native configuration with known scalar types and preserved future fields.

## Extends

- `Readonly`\<`Record`\<`string`, `unknown`\>\>

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L17)

Native configured core count.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/lxc/config-resource.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L14)

Config SHA-1 digest.

***

### hostname?

> `optional` **hostname?**: `string`

Defined in: [src/resources/lxc/config-resource.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L18)

Native hostname.

***

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L15)

Native configured memory limit in MiB.

***

### swap?

> `optional` **swap?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L16)

Native configured swap in MiB.
