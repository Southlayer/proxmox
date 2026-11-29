# Interface: TrafficMetrics

Defined in: [src/resources/metrics/vm-types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L4)

Native counter observations in bytes, optionally augmented by watcher-derived rates.

## Properties

### bytesIn?

> `optional` **bytesIn?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L5)

Bytes received since guest start; history uses rates instead.

***

### bytesInPerSecond?

> `optional` **bytesInPerSecond?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L8)

Derived bytes/second from two valid samples.

***

### bytesOut?

> `optional` **bytesOut?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L7)

Bytes sent since guest start.

***

### bytesOutPerSecond?

> `optional` **bytesOutPerSecond?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L10)

Derived bytes/second from two valid samples.
