# Interface: RequestOptions

Defined in: [src/core/transport.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L37)

Native request settings. RawApi additionally accepts path strings.

## Properties

### body?

> `optional` **body?**: [`RequestBody`](RequestBody.md)

Defined in: [src/core/transport.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L39)

Explicit bounded multipart stream, POST only and mutually exclusive with parameters.

***

### method

> **method**: [`Method`](../type-aliases/Method.md)

Defined in: [src/core/transport.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L46)

HTTP operation; writes are never retried.

***

### parameters?

> `optional` **parameters?**: `Readonly`\<`Record`\<`string`, `string` \| `number` \| `boolean` \| readonly `string`[]\>\>

Defined in: [src/core/transport.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L50)

Query for GET/DELETE, form body for POST/PUT.

***

### path

> **path**: readonly `string`[]

Defined in: [src/core/transport.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L48)

Decoded individual path segments.

***

### responseEnvelope?

> `optional` **responseEnvelope?**: `boolean`

Defined in: [src/core/transport.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L44)

Preserve the native success envelope (including pagination metadata); default false unwraps data.

***

### responseFormat?

> `optional` **responseFormat?**: `"native-json"`

Defined in: [src/core/transport.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L41)

Opt-in native JSON download without the usual data envelope (e.g. node journal).

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/core/transport.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L52)

Stops local waiting; does not cancel remote operations.
