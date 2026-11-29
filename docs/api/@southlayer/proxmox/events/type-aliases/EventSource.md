# Type Alias: EventSource

> **EventSource** = (`signal`, `options`) => `Promise`\<readonly ([`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`EventResource`](../interfaces/EventResource.md)[]\> & `object`)[]\>

Defined in: [src/resources/events/index.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L45)

Read-only source returns failures explicitly so unavailable clusters never look empty.

## Parameters

### signal

`AbortSignal`

### options

[`EventWatchOptions`](../interfaces/EventWatchOptions.md)

## Returns

`Promise`\<readonly ([`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`EventResource`](../interfaces/EventResource.md)[]\> & `object`)[]\>
