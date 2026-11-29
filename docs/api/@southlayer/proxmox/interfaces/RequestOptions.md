# Interface: RequestOptions

Defined in: [src/core/transport.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L38)

Native request settings. RawApi additionally accepts path strings.

## Properties

### body?

> `optional` **body?**: [`RequestBody`](RequestBody.md)

Defined in: [src/core/transport.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L40)

Explicit bounded multipart stream, POST only and mutually exclusive with parameters.

***

### method

> **method**: [`Method`](../type-aliases/Method.md)

Defined in: [src/core/transport.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L47)

HTTP operation; writes are never retried.

***

### parameters?

> `optional` **parameters?**: `Readonly`\<`Record`\<`string`, `string` \| `number` \| `boolean` \| readonly `string`[]\>\>

Defined in: [src/core/transport.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L51)

Query for GET/DELETE, form body for POST/PUT.

***

### path

> **path**: readonly `string`[]

Defined in: [src/core/transport.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L49)

Decoded individual path segments.

***

### responseEnvelope?

> `optional` **responseEnvelope?**: `boolean`

Defined in: [src/core/transport.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L45)

Preserve the native success envelope (including pagination metadata); default false unwraps data.

***

### responseFormat?

> `optional` **responseFormat?**: `"native-json"`

Defined in: [src/core/transport.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L42)

Opt-in native JSON download without the usual data envelope (e.g. node journal).

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/core/transport.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L53)

Stops local waiting; does not cancel remote operations.
