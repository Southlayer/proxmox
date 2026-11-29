# Class: MetricServers

Defined in: [src/resources/metrics/servers.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L46)

Native metric destinations; all network delivery is performed by Proxmox.

## Methods

### create()

> **create**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/metrics/servers.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L62)

Creates native configuration and triggers Proxmox's native connection test; requires Sys.Modify.

#### Parameters

##### id

`string`

##### config

[`MetricServerCreate`](../type-aliases/MetricServerCreate.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### get()

> **get**(`id`): [`MetricServer`](MetricServer.md)

Defined in: [src/resources/metrics/servers.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L57)

Creates an inert destination handle; native backend existence is checked remotely on operations.

#### Parameters

##### id

`string`

#### Returns

[`MetricServer`](MetricServer.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/metrics/servers.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L50)

Lists only native summary fields, requiring Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
