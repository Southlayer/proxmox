# Type Alias: CephDaemonCreate\<Kind\>

> **CephDaemonCreate**\<`Kind`\> = `Kind` _extends_ `"mon"` ? [`CephMonitorConfiguration`](../interfaces/CephMonitorConfiguration.md) : [`CephDaemonConfiguration`](../interfaces/CephDaemonConfiguration.md)

Defined in: [src/resources/ceph/daemons.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L29)

Only MON creation accepts monitor addresses; other daemon creation remains a plain identity object.

## Type Parameters

### Kind

`Kind` _extends_ [`CephDaemonType`](CephDaemonType.md)
