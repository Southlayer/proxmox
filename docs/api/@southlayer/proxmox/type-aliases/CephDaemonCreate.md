# Type Alias: CephDaemonCreate\<Kind\>

> **CephDaemonCreate**\<`Kind`\> = `Kind` *extends* `"mon"` ? [`CephMonitorConfiguration`](../interfaces/CephMonitorConfiguration.md) : [`CephDaemonConfiguration`](../interfaces/CephDaemonConfiguration.md)

Defined in: [src/resources/ceph/daemons.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L29)

Only MON creation accepts monitor addresses; other daemon creation remains a plain identity object.

## Type Parameters

### Kind

`Kind` *extends* [`CephDaemonType`](CephDaemonType.md)
