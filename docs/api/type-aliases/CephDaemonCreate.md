# Type Alias: CephDaemonCreate\<Kind\>

> **CephDaemonCreate**\<`Kind`\> = `Kind` *extends* `"mon"` ? [`CephMonitorConfiguration`](../interfaces/CephMonitorConfiguration.md) : [`CephDaemonConfiguration`](../interfaces/CephDaemonConfiguration.md)

Defined in: [src/resources/ceph/daemons.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/daemons.ts#L29)

Only MON creation accepts monitor addresses; other daemon creation remains a plain identity object.

## Type Parameters

### Kind

`Kind` *extends* [`CephDaemonType`](CephDaemonType.md)
