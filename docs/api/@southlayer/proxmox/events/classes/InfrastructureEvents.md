# Class: InfrastructureEvents

Defined in: [src/resources/events/index.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L55)

Demand-driven subscription retaining only previous inventory and a bounded transition batch.

## Constructors

### Constructor

> **new InfrastructureEvents**(`source`, `lifetime?`): `InfrastructureEvents`

Defined in: [src/resources/events/index.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L57)

Saves an inert source with no polling or background timers.

#### Parameters

##### source

[`EventSource`](../type-aliases/EventSource.md)

##### lifetime?

`AbortSignal`

#### Returns

`InfrastructureEvents`

## Methods

### watch()

> **watch**(`options?`): `AsyncIterableIterator`\<[`InfrastructureEvent`](../interfaces/InfrastructureEvent.md)\>

Defined in: [src/resources/events/index.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L62)

Starts no I/O until the caller requests next(); backpressure pauses polling after each event.

#### Parameters

##### options?

[`EventWatchOptions`](../interfaces/EventWatchOptions.md) = `{}`

#### Returns

`AsyncIterableIterator`\<[`InfrastructureEvent`](../interfaces/InfrastructureEvent.md)\>
