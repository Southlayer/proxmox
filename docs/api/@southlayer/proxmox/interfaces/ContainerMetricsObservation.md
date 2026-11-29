# Interface: ContainerMetricsObservation

Defined in: [src/resources/metrics/resource.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L57)

Container observation; memory is native host cgroup evidence, not QEMU balloon/agent data.

## Properties

### cpuUsage?

> `optional` **cpuUsage?**: `number`

Defined in: [src/resources/metrics/resource.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L62)

Native CPU utilization ratio.

***

### diskRead?

> `optional` **diskRead?**: `number`

Defined in: [src/resources/metrics/resource.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L69)

Native aggregate cumulative read bytes.

***

### diskWritten?

> `optional` **diskWritten?**: `number`

Defined in: [src/resources/metrics/resource.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L70)

Native aggregate cumulative write bytes.

***

### memoryAllocated?

> `optional` **memoryAllocated?**: `number`

Defined in: [src/resources/metrics/resource.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L64)

Configured maximum bytes.

***

### memoryUsed?

> `optional` **memoryUsed?**: `number`

Defined in: [src/resources/metrics/resource.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L63)

Cgroup-observed native memory bytes.

***

### networkIn?

> `optional` **networkIn?**: `number`

Defined in: [src/resources/metrics/resource.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L65)

Native aggregate cumulative network bytes received.

***

### networkOut?

> `optional` **networkOut?**: `number`

Defined in: [src/resources/metrics/resource.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L67)

Native aggregate cumulative network bytes sent.

***

### node

> **node**: `string`

Defined in: [src/resources/metrics/resource.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L58)

Native node.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/metrics/resource.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L72)

Preserved native status data.

***

### status

> **status**: `string`

Defined in: [src/resources/metrics/resource.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L61)

Native container state.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/metrics/resource.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L60)

Local Unix milliseconds.

***

### vmid

> **vmid**: `number`

Defined in: [src/resources/metrics/resource.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L59)

Container ID.
