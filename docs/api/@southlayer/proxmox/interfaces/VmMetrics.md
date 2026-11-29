# Interface: VmMetrics

Defined in: [src/resources/metrics/vm-types.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L32)

One QEMU status observation; no arbitrary guest commands or hidden agent requests.

## Properties

### cpu

> **cpu**: `object`

Defined in: [src/resources/metrics/vm-types.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L37)

CPU ratio relative to assigned logical CPUs, not a percentage.

#### averageUsage?

> `optional` **averageUsage?**: `number`

Watcher trapezoidal time-weighted estimate since first compatible sample.

#### cores?

> `optional` **cores?**: `number`

Native assigned virtual CPU count.

#### usage?

> `optional` **usage?**: `number`

Native observed utilization ratio.

***

### devices?

> `optional` **devices?**: `Readonly`\<`Record`\<`string`, [`DiskMetrics`](DiskMetrics.md)\>\>

Defined in: [src/resources/metrics/vm-types.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L62)

Per-device native block counters; absent means unavailable.

***

### disk

> **disk**: [`DiskMetrics`](DiskMetrics.md)

Defined in: [src/resources/metrics/vm-types.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L57)

Cumulative disk counters and native root capacity.

***

### interfaces?

> `optional` **interfaces?**: `Readonly`\<`Record`\<`string`, [`TrafficMetrics`](TrafficMetrics.md)\>\>

Defined in: [src/resources/metrics/vm-types.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L60)

Per-interface native cumulative traffic; absent means unavailable.

***

### memory

> **memory**: `object`

Defined in: [src/resources/metrics/vm-types.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L43)

Memory fields in bytes; usage denominator is allocated, never clamped.

#### allocated?

> `optional` **allocated?**: `number`

Native maxmem allocation.

#### guestUsed?

> `optional` **guestUsed?**: `number`

Balloon total_mem minus free_mem only when both are supplied.

#### hostUsed?

> `optional` **hostUsed?**: `number`

Native memhost, including QEMU overhead.

#### source

> **source**: `"unknown"` \| `"host"` \| `"guest"`

Provenance of used, not a claim that agent configuration guarantees accuracy.

#### usage?

> `optional` **usage?**: `number`

Native used divided by allocated; may exceed one.

#### used?

> `optional` **used?**: `number`

Native mem observation (balloon-derived or host fallback).

***

### network

> **network**: [`TrafficMetrics`](TrafficMetrics.md)

Defined in: [src/resources/metrics/vm-types.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L56)

Cumulative network counters.

***

### node

> **node**: `string`

Defined in: [src/resources/metrics/vm-types.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L34)

Source node; resolve a fresh handle after migration.

***

### pressure

> **pressure**: [`PressureMetrics`](PressureMetrics.md)

Defined in: [src/resources/metrics/vm-types.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L58)

Native pressure fields when available.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/metrics/vm-types.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L64)

Original validated object retaining unknown native fields.

***

### status

> **status**: `string`

Defined in: [src/resources/metrics/vm-types.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L36)

Native process state.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/metrics/vm-types.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L35)

Local collection wall-clock Unix milliseconds after response consumption.

***

### uptime?

> `optional` **uptime?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L59)

Uptime in seconds.

***

### vmid

> **vmid**: `number`

Defined in: [src/resources/metrics/vm-types.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L33)

Guest identity in this cluster.
