# Interface: CephMonitorConfiguration

Defined in: [src/resources/ceph/daemons.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L25)

Native monitor creation; may also create the first manager as a native side effect.

## Extends

- [`CephDaemonConfiguration`](CephDaemonConfiguration.md)

## Properties

### addresses?

> `optional` **addresses?**: readonly `string`[]

Defined in: [src/resources/ceph/daemons.ts:26](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L26)

Explicit monitor IPv4/IPv6 addresses within the Ceph public networks; otherwise native autodetection.

***

### id

> **id**: `string`

Defined in: [src/resources/ceph/daemons.ts:22](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L22)

Explicit native service ID.

#### Inherited from

[`CephDaemonConfiguration`](CephDaemonConfiguration.md).[`id`](CephDaemonConfiguration.md#id)
