# Interface: PlacementPolicy

Defined in: [src/resources/placement/types.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L74)

Explicit admission policy; memory/storage overcommit never enabled by default.

## Properties

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L84)

Policy node allowlist, intersected with request allowlist.

***

### allowThin

> **allowThin**: `boolean`

Defined in: [src/resources/placement/types.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L82)

Permit explicitly known thin backends; still bounded by reported free bytes.

***

### cpuOvercommit

> **cpuOvercommit**: `number`

Defined in: [src/resources/placement/types.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L75)

Virtual CPUs per logical CPU; default 1.

***

### excludedNodes?

> `optional` **excludedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L85)

Policy node denylist, never overridden by a request.

***

### maxAgeMs

> **maxAgeMs**: `number`

Defined in: [src/resources/placement/types.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L83)

Maximum observation age in milliseconds; default 30000.

***

### memoryOvercommit

> **memoryOvercommit**: `number`

Defined in: [src/resources/placement/types.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L76)

Configured memory/physical memory ratio; default 1.

***

### minimumCpu

> **minimumCpu**: `number`

Defined in: [src/resources/placement/types.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L79)

Required remaining vCPUs after request; default 0.

***

### minimumMemory

> **minimumMemory**: `number`

Defined in: [src/resources/placement/types.ts:80](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L80)

Required remaining memory in MiB; default 0.

***

### minimumStorage

> **minimumStorage**: `number`

Defined in: [src/resources/placement/types.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L81)

Required remaining storage bytes; default 0.

***

### reserveMemory

> **reserveMemory**: `number`

Defined in: [src/resources/placement/types.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L77)

Host memory reservation in MiB; default 0.

***

### reserveStorage

> **reserveStorage**: `number`

Defined in: [src/resources/placement/types.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L78)

Storage reservation in bytes per selected backend; default 0.
