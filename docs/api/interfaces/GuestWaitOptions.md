# Interface: GuestWaitOptions

Defined in: [src/resources/guest-agent/polling.ts:12](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/polling.ts#L12)

Local sequential monitoring controls; never terminate remote guest work.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Extended by

- [`GuestProcessWaitOptions`](GuestProcessWaitOptions.md)

## Properties

### intervalMs?

> `optional` **intervalMs?**: `number`

Defined in: [src/resources/guest-agent/polling.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/polling.ts#L14)

Poll interval in milliseconds, default 2000.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

---

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/resources/guest-agent/polling.ts:16](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/polling.ts#L16)

Overall local deadline in milliseconds, default 120000.
