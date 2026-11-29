# Interface: FleetHistorySeries

Defined in: [src/resources/fleet/metrics.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L8)

Per-resource historical rate evidence; timestamps are native Unix seconds.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/fleet/metrics.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L9)

Cluster-qualified node.

***

### node

> **node**: `string`

Defined in: [src/resources/fleet/metrics.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L10)

Native node identity.

***

### points

> **points**: readonly `Readonly`\<`Record`\<`string`, `number` \| `null`\>\>[]

Defined in: [src/resources/fleet/metrics.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L11)

Unmodified numeric native RRD buckets, including unavailable null fields.
