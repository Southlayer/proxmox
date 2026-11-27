# Interface: GuestProcessWaitOptions

Defined in: [src/resources/guest-agent/process.ts:17](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L17)

Process monitoring with optional explicit nonzero-exit rejection.

## Extends

- [`GuestWaitOptions`](GuestWaitOptions.md)

## Properties

### intervalMs?

> `optional` **intervalMs?**: `number`

Defined in: [src/resources/guest-agent/polling.ts:14](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/polling.ts#L14)

Poll interval in milliseconds, default 2000.

#### Inherited from

[`GuestWaitOptions`](GuestWaitOptions.md).[`intervalMs`](GuestWaitOptions.md#intervalms)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`GuestWaitOptions`](GuestWaitOptions.md).[`signal`](GuestWaitOptions.md#signal)

***

### throwOnNonZero?

> `optional` **throwOnNonZero?**: `boolean`

Defined in: [src/resources/guest-agent/process.ts:19](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/process.ts#L19)

Default false returns native failure evidence instead of throwing.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/resources/guest-agent/polling.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/polling.ts#L16)

Overall local deadline in milliseconds, default 120000.

#### Inherited from

[`GuestWaitOptions`](GuestWaitOptions.md).[`timeoutMs`](GuestWaitOptions.md#timeoutms)
