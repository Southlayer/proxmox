# Interface: DiskMetrics

Defined in: src/resources/metrics/vm-types.ts:14

Native block counters and root-disk capacity.

## Properties

### bytesRead?

> `optional` **bytesRead?**: `number`

Defined in: src/resources/metrics/vm-types.ts:15

Cumulative bytes read.

***

### bytesWritten?

> `optional` **bytesWritten?**: `number`

Defined in: src/resources/metrics/vm-types.ts:16

Cumulative bytes written.

***

### capacity?

> `optional` **capacity?**: `number`

Defined in: src/resources/metrics/vm-types.ts:17

Native root disk capacity in bytes, not total disk capacity.

***

### readBytesPerSecond?

> `optional` **readBytesPerSecond?**: `number`

Defined in: src/resources/metrics/vm-types.ts:19

Derived bytes/second read.

***

### writeBytesPerSecond?

> `optional` **writeBytesPerSecond?**: `number`

Defined in: src/resources/metrics/vm-types.ts:20

Derived bytes/second written.
