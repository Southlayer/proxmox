# Interface: VmHistoryPoint

Defined in: [src/resources/metrics/vm-types.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L69)

Typed normalized historical bucket; native gaps remain explicit.

## Properties

### cpuUsage?

> `optional` **cpuUsage?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L72)

CPU utilization ratio.

***

### diskReadPerSecond?

> `optional` **diskReadPerSecond?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:80](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L80)

Consolidated disk read bytes/second, already a rate.

***

### diskWritePerSecond?

> `optional` **diskWritePerSecond?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L82)

Consolidated disk write bytes/second, already a rate.

***

### memoryAllocated?

> `optional` **memoryAllocated?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L75)

Native memtotal bytes.

***

### memoryUsed?

> `optional` **memoryUsed?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L73)

Native memused bytes; balloon/host provenance is not recoverable from RRD.

***

### networkInPerSecond?

> `optional` **networkInPerSecond?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L76)

Consolidated network receive bytes/second, already a rate.

***

### networkOutPerSecond?

> `optional` **networkOutPerSecond?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L78)

Consolidated network send bytes/second.

***

### raw

> **raw**: [`RRDPoint`](../type-aliases/RRDPoint.md)

Defined in: [src/resources/metrics/vm-types.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L84)

Unmodified native bucket including null gaps.

***

### timestamp?

> `optional` **timestamp?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L70)

Native Unix seconds; undefined for an untimed bucket.
