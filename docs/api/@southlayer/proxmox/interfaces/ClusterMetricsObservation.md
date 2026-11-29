# Interface: ClusterMetricsObservation

Defined in: [src/resources/metrics/resource.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L110)

ACL-visible cluster resource snapshot; does not double-count shared storage or average ratios blindly.

## Properties

### partial

> **partial**: `true`

Defined in: [src/resources/metrics/resource.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L113)

Explicitly ACL-filtered, not a guaranteed complete inventory.

***

### resources

> **resources**: readonly [`ClusterResource`](ClusterResource.md)[]

Defined in: [src/resources/metrics/resource.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L112)

ACL-visible native resources with their identities and raw evidence.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/metrics/resource.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L111)

Local Unix milliseconds; individual remote data can be older.
