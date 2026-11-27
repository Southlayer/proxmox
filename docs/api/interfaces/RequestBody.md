# Interface: RequestBody

Defined in: [src/core/body-types.ts:2](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/body-types.ts#L2)

Explicit one-shot multipart body. The caller owns input resources until the request settles.

## Properties

### byteLength

> **byteLength**: `number`

Defined in: [src/core/body-types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/body-types.ts#L4)

Exact byte count, validated and enforced without buffering the body.

---

### contentType

> **contentType**: `string`

Defined in: [src/core/body-types.ts:6](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/body-types.ts#L6)

Multipart media type with a safe bounded boundary.

---

### createStream

> **createStream**: () => `AsyncIterable`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Defined in: [src/core/body-types.ts:8](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/body-types.ts#L8)

Opens a bounded-buffer readable only after authentication and admission. Never retried.

#### Returns

`AsyncIterable`\<`Uint8Array`\<`ArrayBufferLike`\>\>
