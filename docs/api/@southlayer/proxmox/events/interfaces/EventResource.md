# Interface: EventResource

Defined in: [src/resources/events/sources.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L23)

Native observations projected to non-sensitive comparison fields.

## Extends

- [`ClusterResource`](../../interfaces/ClusterResource.md)

## Properties

### cpu?

> `optional` **cpu?**: `number`

Defined in: [src/resources/cluster/types.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L46)

CPU utilization ratio, not percent.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`cpu`](../../interfaces/ClusterResource.md#cpu)

***

### id

> **id**: `string`

Defined in: [src/resources/cluster/types.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L34)

Native resource identifier.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`id`](../../interfaces/ClusterResource.md#id)

***

### kind?

> `optional` **kind?**: [`EventDetail`](../type-aliases/EventDetail.md)

Defined in: [src/resources/events/sources.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L26)

Observation semantics distinct from resource lifecycle.

***

### maxmem?

> `optional` **maxmem?**: `number`

Defined in: [src/resources/cluster/types.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L50)

Available memory in bytes.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`maxmem`](../../interfaces/ClusterResource.md#maxmem)

***

### mem?

> `optional` **mem?**: `number`

Defined in: [src/resources/cluster/types.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L48)

Used memory in bytes.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`mem`](../../interfaces/ClusterResource.md#mem)

***

### name?

> `optional` **name?**: `string`

Defined in: [src/resources/cluster/types.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L40)

Resource name, if supplied.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`name`](../../interfaces/ClusterResource.md#name)

***

### node?

> `optional` **node?**: `string`

Defined in: [src/resources/cluster/types.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L42)

Current node, if supplied; migration can make this stale.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`node`](../../interfaces/ClusterResource.md#node)

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/cluster/types.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L54)

Additional native fields are preserved as unknown.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`raw`](../../interfaces/ClusterResource.md#raw)

***

### revision?

> `optional` **revision?**: `string`

Defined in: [src/resources/events/sources.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L24)

Native config digest; no config values are retained.

***

### scope?

> `optional` **scope?**: `string`

Defined in: [src/resources/events/sources.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L25)

Independently failing source scope, used to prevent false missing-resource events.

***

### status?

> `optional` **status?**: `string`

Defined in: [src/resources/cluster/types.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L38)

Current native status.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`status`](../../interfaces/ClusterResource.md#status)

***

### type

> **type**: `string`

Defined in: [src/resources/cluster/types.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L36)

Native resource type; future types are retained.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`type`](../../interfaces/ClusterResource.md#type)

***

### uptime?

> `optional` **uptime?**: `number`

Defined in: [src/resources/cluster/types.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L52)

Uptime in seconds.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`uptime`](../../interfaces/ClusterResource.md#uptime)

***

### vmid?

> `optional` **vmid?**: `number`

Defined in: [src/resources/cluster/types.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/cluster/types.ts#L44)

Guest ID for QEMU/LXC.

#### Inherited from

[`ClusterResource`](../../interfaces/ClusterResource.md).[`vmid`](../../interfaces/ClusterResource.md#vmid)
