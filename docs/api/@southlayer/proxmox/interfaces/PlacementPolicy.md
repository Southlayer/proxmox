# Interface: PlacementPolicy

Defined in: src/resources/placement/types.ts:74

Explicit admission policy; memory/storage overcommit never enabled by default.

## Properties

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: src/resources/placement/types.ts:84

Policy node allowlist, intersected with request allowlist.

***

### allowThin

> **allowThin**: `boolean`

Defined in: src/resources/placement/types.ts:82

Permit explicitly known thin backends; still bounded by reported free bytes.

***

### cpuOvercommit

> **cpuOvercommit**: `number`

Defined in: src/resources/placement/types.ts:75

Virtual CPUs per logical CPU; default 1.

***

### excludedNodes?

> `optional` **excludedNodes?**: readonly `string`[]

Defined in: src/resources/placement/types.ts:85

Policy node denylist, never overridden by a request.

***

### maxAgeMs

> **maxAgeMs**: `number`

Defined in: src/resources/placement/types.ts:83

Maximum observation age in milliseconds; default 30000.

***

### memoryOvercommit

> **memoryOvercommit**: `number`

Defined in: src/resources/placement/types.ts:76

Configured memory/physical memory ratio; default 1.

***

### minimumCpu

> **minimumCpu**: `number`

Defined in: src/resources/placement/types.ts:79

Required remaining vCPUs after request; default 0.

***

### minimumMemory

> **minimumMemory**: `number`

Defined in: src/resources/placement/types.ts:80

Required remaining memory in MiB; default 0.

***

### minimumStorage

> **minimumStorage**: `number`

Defined in: src/resources/placement/types.ts:81

Required remaining storage bytes; default 0.

***

### reserveMemory

> **reserveMemory**: `number`

Defined in: src/resources/placement/types.ts:77

Host memory reservation in MiB; default 0.

***

### reserveStorage

> **reserveStorage**: `number`

Defined in: src/resources/placement/types.ts:78

Storage reservation in bytes per selected backend; default 0.
