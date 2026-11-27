# Interface: CephInitialization

Defined in: [src/resources/ceph/types.ts:89](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L89)

Explicit initial configuration. Native existing-global behavior can ignore options; never asserts reconfiguration.

## Properties

### clusterNetwork?

> `optional` **clusterNetwork?**: `string`

Defined in: [src/resources/ceph/types.ts:91](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L91)

Optional separate cluster network, requires publicNetwork.

***

### minSize?

> `optional` **minSize?**: `number`

Defined in: [src/resources/ceph/types.ts:93](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L93)

Explicit minimum default replication size, 1–7; set together with size.

***

### publicNetwork?

> `optional` **publicNetwork?**: `string`

Defined in: [src/resources/ceph/types.ts:90](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L90)

Trusted public Ceph network CIDR.

***

### size?

> `optional` **size?**: `number`

Defined in: [src/resources/ceph/types.ts:92](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L92)

Explicit default replication size, 1–7.
