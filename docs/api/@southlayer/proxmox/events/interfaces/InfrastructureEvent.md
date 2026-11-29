# Interface: InfrastructureEvent

Defined in: [src/resources/events/index.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L14)

Polling is inferred state comparison, never guaranteed native event delivery.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/events/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L20)

Application cluster ID.

***

### provenance

> **provenance**: `"inferred"`

Defined in: [src/resources/events/index.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L25)

This subsystem does not expose a native push subscription.

***

### resource?

> `optional` **resource?**: `string`

Defined in: [src/resources/events/index.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L21)

Native resource ID when applicable.

***

### resourceType?

> `optional` **resourceType?**: `string`

Defined in: [src/resources/events/index.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L22)

Native resource category.

***

### status?

> `optional` **status?**: `string`

Defined in: [src/resources/events/index.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L23)

Native observed status, not configuration/guest readiness inference.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/events/index.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L24)

Wall-clock transition observation milliseconds.

***

### type

> **type**: `"resource-discovered"` \| `"resource-missing"` \| `"status-changed"` \| `"cluster-unavailable"`

Defined in: [src/resources/events/index.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L15)

Observed transition; missing is not confirmed deletion.
