# Interface: NodeMetricsObservation

Defined in: [src/resources/metrics/resource.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L8)

Host observation, distinct from guest memory or allocated vCPU totals.

## Properties

### cpu

> **cpu**: `object`

Defined in: [src/resources/metrics/resource.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L11)

Native CPU utilization ratio, logical threads and physical cores.

#### logical

> **logical**: `number`

Logical threads.

#### physical

> **physical**: `number`

Physical cores.

#### usage

> **usage**: `number`

Utilization ratio.

***

### memory

> **memory**: `object`

Defined in: [src/resources/metrics/resource.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L16)

Native host memory bytes.

#### available

> **available**: `number`

Available host bytes.

#### total

> **total**: `number`

Total bytes.

#### used

> **used**: `number`

Used host bytes.

***

### node

> **node**: `string`

Defined in: [src/resources/metrics/resource.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L9)

Native node identity.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/metrics/resource.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L21)

Unmodified native host status evidence.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/metrics/resource.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L10)

Local Unix milliseconds.
