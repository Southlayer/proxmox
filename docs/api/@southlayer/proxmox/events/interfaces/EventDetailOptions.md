# Interface: EventDetailOptions

Defined in: [src/resources/events/sources.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L34)

Explicit additional watch costs and application placement requirements.

## Extended by

- [`EventWatchOptions`](EventWatchOptions.md)

## Properties

### details?

> `optional` **details?**: readonly [`EventDetail`](../type-aliases/EventDetail.md)[]

Defined in: [src/resources/events/sources.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L35)

Optional native source families; default aggregate lifecycle only.

***

### maxGuestReads?

> `optional` **maxGuestReads?**: `number`

Defined in: [src/resources/events/sources.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L36)

Bound per-guest config/readiness reads, default 1000, maximum 10000.

***

### placements?

> `optional` **placements?**: readonly `object`[]

Defined in: [src/resources/events/sources.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L37)

Explicit placement queries; no scheduling or reservation is performed.
