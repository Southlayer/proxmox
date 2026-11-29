# Interface: TrafficMetrics

Defined in: src/resources/metrics/vm-types.ts:4

Native counter observations in bytes, optionally augmented by watcher-derived rates.

## Properties

### bytesIn?

> `optional` **bytesIn?**: `number`

Defined in: src/resources/metrics/vm-types.ts:5

Bytes received since guest start; history uses rates instead.

***

### bytesInPerSecond?

> `optional` **bytesInPerSecond?**: `number`

Defined in: src/resources/metrics/vm-types.ts:8

Derived bytes/second from two valid samples.

***

### bytesOut?

> `optional` **bytesOut?**: `number`

Defined in: src/resources/metrics/vm-types.ts:7

Bytes sent since guest start.

***

### bytesOutPerSecond?

> `optional` **bytesOutPerSecond?**: `number`

Defined in: src/resources/metrics/vm-types.ts:10

Derived bytes/second from two valid samples.
