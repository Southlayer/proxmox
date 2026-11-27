# Interface: TaskListOptions

Defined in: [src/tasks/types.ts:77](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L77)

Native node task history filters. Cluster recent task listing accepts only cancellation.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### errors?

> `optional` **errors?**: `boolean`

Defined in: [src/tasks/types.ts:95](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L95)

Native errors filter; false is preserved.

***

### limit?

> `optional` **limit?**: `number`

Defined in: [src/tasks/types.ts:81](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L81)

Number of entries, 0–1000; zero returns none.

***

### offset?

> `optional` **offset?**: `number`

Defined in: [src/tasks/types.ts:79](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L79)

Zero-based native start offset.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### since?

> `optional` **since?**: `number`

Defined in: [src/tasks/types.ts:91](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L91)

Unix start-time lower bound in seconds.

***

### source?

> `optional` **source?**: `"all"` \| `"active"` \| `"archive"`

Defined in: [src/tasks/types.ts:89](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L89)

Native history source; default archive.

***

### statuses?

> `optional` **statuses?**: readonly (`"error"` \| `"unknown"` \| `"warning"` \| `"ok"`)[]

Defined in: [src/tasks/types.ts:97](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L97)

Native status categories; errors=true takes precedence upstream.

***

### type?

> `optional` **type?**: `string`

Defined in: [src/tasks/types.ts:85](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L85)

Exact native operation typefilter.

***

### until?

> `optional` **until?**: `number`

Defined in: [src/tasks/types.ts:93](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L93)

Unix start-time upper bound in seconds.

***

### user?

> `optional` **user?**: `string`

Defined in: [src/tasks/types.ts:83](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L83)

Case-insensitive native userfilter.

***

### vmid?

> `optional` **vmid?**: `number`

Defined in: [src/tasks/types.ts:87](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L87)

Guest ID filter.
