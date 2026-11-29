# Interface: ReplicationConfig

Defined in: [src/resources/replication/index.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L14)

Mutable native replication settings; target is fixed after job creation.

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/replication/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L18)

Native job description.

***

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/replication/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L17)

Disable execution without deleting configuration.

***

### rate?

> `optional` **rate?**: `number`

Defined in: [src/resources/replication/index.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L16)

Maximum megabytes/second, minimum 1; native schema calls this mbps.

***

### schedule?

> `optional` **schedule?**: `string`

Defined in: [src/resources/replication/index.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L15)

Native calendar expression; upstream default is every 15 minutes.

***

### skip-freeze-fs?

> `optional` **skip-freeze-fs?**: `boolean`

Defined in: [src/resources/replication/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L19)

Skip filesystem freeze; never implies filesystem consistency.
