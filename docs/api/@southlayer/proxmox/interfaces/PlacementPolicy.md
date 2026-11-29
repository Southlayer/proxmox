# Interface: PlacementPolicy

Defined in: [src/resources/placement/types.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L82)

Explicit admission policy; memory/storage overcommit never enabled by default.

## Properties

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:92](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L92)

Policy node allowlist, intersected with request allowlist.

***

### allowThin

> **allowThin**: `boolean`

Defined in: [src/resources/placement/types.ts:90](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L90)

Permit explicitly known thin backends; still bounded by reported free bytes.

***

### cpuOvercommit

> **cpuOvercommit**: `number`

Defined in: [src/resources/placement/types.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L83)

Virtual CPUs per logical CPU; default 1.

***

### excludedNodes?

> `optional` **excludedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L93)

Policy node denylist, never overridden by a request.

***

### maxAgeMs

> **maxAgeMs**: `number`

Defined in: [src/resources/placement/types.ts:91](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L91)

Maximum observation age in milliseconds; default 30000.

***

### memoryOvercommit

> **memoryOvercommit**: `number`

Defined in: [src/resources/placement/types.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L84)

Configured memory/physical memory ratio; default 1.

***

### minimumCpu

> **minimumCpu**: `number`

Defined in: [src/resources/placement/types.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L87)

Required remaining vCPUs after request; default 0.

***

### minimumMemory

> **minimumMemory**: `number`

Defined in: [src/resources/placement/types.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L88)

Required remaining memory in MiB; default 0.

***

### minimumStorage

> **minimumStorage**: `number`

Defined in: [src/resources/placement/types.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L89)

Required remaining storage bytes; default 0.

***

### reserveMemory

> **reserveMemory**: `number`

Defined in: [src/resources/placement/types.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L85)

Host memory reservation in MiB; default 0.

***

### reserveStorage

> **reserveStorage**: `number`

Defined in: [src/resources/placement/types.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L86)

Storage reservation in bytes per selected backend; default 0.
