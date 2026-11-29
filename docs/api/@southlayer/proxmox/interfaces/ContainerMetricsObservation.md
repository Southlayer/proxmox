# Interface: ContainerMetricsObservation

Defined in: src/resources/metrics/resource.ts:57

Container observation; memory is native host cgroup evidence, not QEMU balloon/agent data.

## Properties

### cpuUsage?

> `optional` **cpuUsage?**: `number`

Defined in: src/resources/metrics/resource.ts:62

Native CPU utilization ratio.

***

### diskRead?

> `optional` **diskRead?**: `number`

Defined in: src/resources/metrics/resource.ts:69

Native aggregate cumulative read bytes.

***

### diskWritten?

> `optional` **diskWritten?**: `number`

Defined in: src/resources/metrics/resource.ts:70

Native aggregate cumulative write bytes.

***

### memoryAllocated?

> `optional` **memoryAllocated?**: `number`

Defined in: src/resources/metrics/resource.ts:64

Configured maximum bytes.

***

### memoryUsed?

> `optional` **memoryUsed?**: `number`

Defined in: src/resources/metrics/resource.ts:63

Cgroup-observed native memory bytes.

***

### networkIn?

> `optional` **networkIn?**: `number`

Defined in: src/resources/metrics/resource.ts:65

Native aggregate cumulative network bytes received.

***

### networkOut?

> `optional` **networkOut?**: `number`

Defined in: src/resources/metrics/resource.ts:67

Native aggregate cumulative network bytes sent.

***

### node

> **node**: `string`

Defined in: src/resources/metrics/resource.ts:58

Native node.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: src/resources/metrics/resource.ts:72

Preserved native status data.

***

### status

> **status**: `string`

Defined in: src/resources/metrics/resource.ts:61

Native container state.

***

### timestamp

> **timestamp**: `number`

Defined in: src/resources/metrics/resource.ts:60

Local Unix milliseconds.

***

### vmid

> **vmid**: `number`

Defined in: src/resources/metrics/resource.ts:59

Container ID.
