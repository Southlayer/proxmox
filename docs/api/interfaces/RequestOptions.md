# Interface: RequestOptions

Defined in: [src/core/transport.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L36)

Native request settings. RawApi additionally accepts path strings.

## Properties

### body?

> `optional` **body?**: [`RequestBody`](RequestBody.md)

Defined in: [src/core/transport.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L38)

Explicit bounded multipart stream, POST only and mutually exclusive with parameters.

---

### method

> **method**: [`Method`](../type-aliases/Method.md)

Defined in: [src/core/transport.ts:43](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L43)

HTTP operation; writes are never retried.

---

### parameters?

> `optional` **parameters?**: `Readonly`\<`Record`\<`string`, `string` \| `number` \| `boolean` \| readonly `string`[]\>\>

Defined in: [src/core/transport.ts:47](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L47)

Query for GET/DELETE, form body for POST/PUT.

---

### path

> **path**: readonly `string`[]

Defined in: [src/core/transport.ts:45](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L45)

Decoded individual path segments.

---

### responseEnvelope?

> `optional` **responseEnvelope?**: `boolean`

Defined in: [src/core/transport.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L41)

Preserve the native success envelope (including pagination metadata); default false unwraps data.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/core/transport.ts:49](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L49)

Stops local waiting; does not cancel remote operations.
