# Interface: LXCConfig

Defined in: [src/resources/lxc/configuration.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L6)

Native container configuration, distinct from QEMU device configuration.

## Properties

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/lxc/configuration.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L10)

Assigned cores, 1–8192.

***

### cpulimit?

> `optional` **cpulimit?**: `number`

Defined in: [src/resources/lxc/configuration.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L11)

CPU time limit; zero means unlimited.

***

### cpuunits?

> `optional` **cpuunits?**: `number`

Defined in: [src/resources/lxc/configuration.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L12)

Native scheduler weight, clamped by the host cgroup version.

***

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/lxc/configuration.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L16)

Container description.

***

### features?

> `optional` **features?**: `string`

Defined in: [src/resources/lxc/configuration.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L19)

Native feature compound; privileged features require additional permissions.

***

### hostname?

> `optional` **hostname?**: `string`

Defined in: [src/resources/lxc/configuration.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L7)

Container DNS hostname.

***

### interfaces?

> `optional` **interfaces?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/lxc/configuration.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L24)

Native net0–net9 compounds.

***

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/lxc/configuration.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L8)

Memory limit in MiB, minimum 16.

***

### mounts?

> `optional` **mounts?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/lxc/configuration.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L21)

Native mp0–mp255 compounds, including guest mount path.

***

### nameserver?

> `optional` **nameserver?**: `string`

Defined in: [src/resources/lxc/configuration.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L17)

Native nameserver list.

***

### onboot?

> `optional` **onboot?**: `boolean`

Defined in: [src/resources/lxc/configuration.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L14)

Start at host boot.

***

### rootfs?

> `optional` **rootfs?**: `string`

Defined in: [src/resources/lxc/configuration.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L20)

Root volume or explicit native allocation compound.

***

### searchdomain?

> `optional` **searchdomain?**: `string`

Defined in: [src/resources/lxc/configuration.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L18)

Native DNS search domains.

***

### startup?

> `optional` **startup?**: `string`

Defined in: [src/resources/lxc/configuration.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L15)

Native startup order/up/down compound.

***

### swap?

> `optional` **swap?**: `number`

Defined in: [src/resources/lxc/configuration.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L9)

Swap allowance in MiB; zero disables swap.

***

### unprivileged?

> `optional` **unprivileged?**: `boolean`

Defined in: [src/resources/lxc/configuration.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L13)

User namespace isolation; creation defaults should be explicit.
