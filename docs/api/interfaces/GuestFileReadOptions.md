# Interface: GuestFileReadOptions

Defined in: [src/resources/guest-agent/files.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/files.ts#L20)

One bounded file read; no streaming or repeated/chunked reads are implicit.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [src/resources/guest-agent/files.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/files.ts#L22)

Maximum guest bytes, 1–524288; default 65536. Transport limit still applies.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
