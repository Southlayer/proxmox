# Interface: LXCConfiguration

Defined in: [src/resources/lxc/config-resource.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L21)

Native configuration with known scalar types and preserved future fields.

## Extends

- `Readonly`\<`Record`\<`string`, `unknown`\>\>

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L25)

Native configured core count.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/lxc/config-resource.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L22)

Config SHA-1 digest.

***

### hostname?

> `optional` **hostname?**: `string`

Defined in: [src/resources/lxc/config-resource.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L26)

Native hostname.

***

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L23)

Native configured memory limit in MiB.

***

### swap?

> `optional` **swap?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L24)

Native configured swap in MiB.
