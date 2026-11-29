# Interface: InfrastructureEvent

Defined in: [src/resources/events/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L17)

Polling is inferred state comparison, never guaranteed native event delivery.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/events/index.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L32)

Application cluster ID.

***

### provenance

> **provenance**: `"inferred"`

Defined in: [src/resources/events/index.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L37)

This subsystem does not expose a native push subscription.

***

### resource?

> `optional` **resource?**: `string`

Defined in: [src/resources/events/index.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L33)

Native resource ID when applicable.

***

### resourceType?

> `optional` **resourceType?**: `string`

Defined in: [src/resources/events/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L34)

Native resource category.

***

### status?

> `optional` **status?**: `string`

Defined in: [src/resources/events/index.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L35)

Native observed status, not configuration/guest readiness inference.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/events/index.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L36)

Wall-clock transition observation milliseconds.

***

### type

> **type**: `"resource-discovered"` \| `"resource-missing"` \| `"status-changed"` \| `"cluster-unavailable"` \| `"cluster-available"` \| `"source-unavailable"` \| `"configuration-changed"` \| `"storage-health-changed"` \| `"ceph-health-changed"` \| `"ha-state-changed"` \| `"task-completed"` \| `"guest-readiness-observed"` \| `"placement-eligibility-changed"`

Defined in: [src/resources/events/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L18)

Observed transition; missing is not confirmed deletion.
