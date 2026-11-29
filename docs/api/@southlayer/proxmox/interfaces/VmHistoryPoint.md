# Interface: VmHistoryPoint

Defined in: src/resources/metrics/vm-types.ts:69

Typed normalized historical bucket; native gaps remain explicit.

## Properties

### cpuUsage?

> `optional` **cpuUsage?**: `number`

Defined in: src/resources/metrics/vm-types.ts:72

CPU utilization ratio.

***

### diskReadPerSecond?

> `optional` **diskReadPerSecond?**: `number`

Defined in: src/resources/metrics/vm-types.ts:80

Consolidated disk read bytes/second, already a rate.

***

### diskWritePerSecond?

> `optional` **diskWritePerSecond?**: `number`

Defined in: src/resources/metrics/vm-types.ts:82

Consolidated disk write bytes/second, already a rate.

***

### memoryAllocated?

> `optional` **memoryAllocated?**: `number`

Defined in: src/resources/metrics/vm-types.ts:75

Native memtotal bytes.

***

### memoryUsed?

> `optional` **memoryUsed?**: `number`

Defined in: src/resources/metrics/vm-types.ts:73

Native memused bytes; balloon/host provenance is not recoverable from RRD.

***

### networkInPerSecond?

> `optional` **networkInPerSecond?**: `number`

Defined in: src/resources/metrics/vm-types.ts:76

Consolidated network receive bytes/second, already a rate.

***

### networkOutPerSecond?

> `optional` **networkOutPerSecond?**: `number`

Defined in: src/resources/metrics/vm-types.ts:78

Consolidated network send bytes/second.

***

### raw

> **raw**: [`RRDPoint`](../type-aliases/RRDPoint.md)

Defined in: src/resources/metrics/vm-types.ts:84

Unmodified native bucket including null gaps.

***

### timestamp?

> `optional` **timestamp?**: `number`

Defined in: src/resources/metrics/vm-types.ts:70

Native Unix seconds; undefined for an untimed bucket.
