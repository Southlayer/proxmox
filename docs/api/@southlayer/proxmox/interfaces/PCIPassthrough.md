# Interface: PCIPassthrough

Defined in: [src/resources/hardware/passthrough.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L13)

Explicit PCI source/options; hardware preparation is application-owned.

## Properties

### host?

> `optional` **host?**: `string`

Defined in: [src/resources/hardware/passthrough.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L14)

Native PCI address or semicolon-separated function list; mutually exclusive with mapping.

***

### mapping?

> `optional` **mapping?**: `string`

Defined in: [src/resources/hardware/passthrough.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L15)

Cluster logical mapping; mutually exclusive with host.

***

### mdev?

> `optional` **mdev?**: `string`

Defined in: [src/resources/hardware/passthrough.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L19)

Native mediated-device type.

***

### pcie?

> `optional` **pcie?**: `boolean`

Defined in: [src/resources/hardware/passthrough.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L16)

PCIe bus, requiring appropriate Q35 guest configuration.

***

### rombar?

> `optional` **rombar?**: `boolean`

Defined in: [src/resources/hardware/passthrough.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L17)

Expose device ROM.

***

### x-vga?

> `optional` **x-vga?**: `boolean`

Defined in: [src/resources/hardware/passthrough.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/hardware/passthrough.ts#L18)

GPU VFIO VGA flag; does not configure host drivers.
