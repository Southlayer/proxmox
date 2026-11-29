# Interface: BulkOptions

Defined in: [src/resources/bulk/index.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L4)

Execution controls; callbacks must honor cancellation and never silently replay writes.

## Properties

### concurrency?

> `optional` **concurrency?**: `number`

Defined in: [src/resources/bulk/index.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L5)

Maximum concurrent callbacks; default 4, maximum 64.

***

### failFast?

> `optional` **failFast?**: `boolean`

Defined in: [src/resources/bulk/index.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L6)

Stop scheduling after the first failure; active writes may still complete.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/bulk/index.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L7)

Cancel queued work and notify active callbacks.
