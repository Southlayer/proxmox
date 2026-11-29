# Interface: FleetHistoryPoint

Defined in: [src/resources/fleet/metrics.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L14)

Aligned aggregate observations never interpolate, fill gaps or sum MAX peaks as simultaneous rates.

## Properties

### bytesInPerSecond?

> `optional` **bytesInPerSecond?**: `number`

Defined in: [src/resources/fleet/metrics.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L18)

Sum of node interface receive rates, not unique external traffic.

***

### bytesOutPerSecond?

> `optional` **bytesOutPerSecond?**: `number`

Defined in: [src/resources/fleet/metrics.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L19)

Sum of node interface transmit rates.

***

### cpuUsage?

> `optional` **cpuUsage?**: `number`

Defined in: [src/resources/fleet/metrics.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L20)

Native-maxcpu-weighted AVERAGE bucket ratio estimate; not an exact time-weighted ratio under changing capacity.

***

### expected

> **expected**: `number`

Defined in: [src/resources/fleet/metrics.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L16)

Expected series contributors.

***

### memoryTotalBytes?

> `optional` **memoryTotalBytes?**: `number`

Defined in: [src/resources/fleet/metrics.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L22)

Sum of complete aligned host total-memory gauges in bytes.

***

### memoryUsedBytes?

> `optional` **memoryUsedBytes?**: `number`

Defined in: [src/resources/fleet/metrics.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L21)

Sum of complete aligned host used-memory gauges in bytes.

***

### observed

> **observed**: `number`

Defined in: [src/resources/fleet/metrics.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L17)

Series with that exact timestamp.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/fleet/metrics.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L15)

Native bucket timestamp seconds.
