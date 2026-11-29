# Interface: LXCNetwork

Defined in: [src/resources/lxc/devices.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L8)

Typed native container veth configuration; no network/host application is implicit.

## Properties

### bridge?

> `optional` **bridge?**: `string`

Defined in: [src/resources/lxc/devices.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L10)

Host bridge or VNet.

***

### firewall?

> `optional` **firewall?**: `boolean`

Defined in: [src/resources/lxc/devices.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L18)

Enable native guest firewall for this interface.

***

### gateway4?

> `optional` **gateway4?**: `string`

Defined in: [src/resources/lxc/devices.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L12)

IPv4 gateway address.

***

### gateway6?

> `optional` **gateway6?**: `string`

Defined in: [src/resources/lxc/devices.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L14)

IPv6 gateway address.

***

### ipv4?

> `optional` **ipv4?**: `string`

Defined in: [src/resources/lxc/devices.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L11)

Static CIDR, dhcp or manual.

***

### ipv6?

> `optional` **ipv6?**: `string`

Defined in: [src/resources/lxc/devices.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L13)

Static CIDR, auto, dhcp or manual.

***

### linkDown?

> `optional` **linkDown?**: `boolean`

Defined in: [src/resources/lxc/devices.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L19)

Disconnect this link explicitly.

***

### mac?

> `optional` **mac?**: `string`

Defined in: [src/resources/lxc/devices.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L15)

Explicit MAC address.

***

### mtu?

> `optional` **mtu?**: `number`

Defined in: [src/resources/lxc/devices.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L17)

MTU 64–65535 bytes.

***

### name

> **name**: `string`

Defined in: [src/resources/lxc/devices.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L9)

Guest-visible interface name.

***

### rate?

> `optional` **rate?**: `number`

Defined in: [src/resources/lxc/devices.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L20)

Native interface rate limit in megabytes/second.

***

### tag?

> `optional` **tag?**: `number`

Defined in: [src/resources/lxc/devices.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/devices.ts#L16)

VLAN tag 1–4094.
