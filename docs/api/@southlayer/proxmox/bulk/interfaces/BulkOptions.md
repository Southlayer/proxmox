# Interface: BulkOptions

Defined in: [src/resources/bulk/index.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L10)

Explicit execution controls; no remote operation is silently replayed.

## Properties

### concurrency?

> `optional` **concurrency?**: `number`

Defined in: [src/resources/bulk/index.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L11)

Active callback limit, default min(4, client limit), maximum 64.

***

### failFast?

> `optional` **failFast?**: `boolean`

Defined in: [src/resources/bulk/index.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L12)

Stop scheduling after first observed failure; active writes may finish.

***

### mode?

> `optional` **mode?**: `"write"` \| `"read"`

Defined in: [src/resources/bulk/index.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L15)

Explicit read-only callbacks may use precise local cancellation outcome; default write is conservative.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/bulk/index.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L13)

Local cancellation, never remote cancellation.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/resources/bulk/index.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L14)

Whole batch deadline milliseconds, including queued work.
