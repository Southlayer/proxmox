# Type Alias: EventSource

> **EventSource** = (`signal`, `options`) => `Promise`\<readonly [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterResource`](../../interfaces/ClusterResource.md)[]\>[]\>

Defined in: [src/resources/events/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/index.ts#L34)

Read-only source returns failures explicitly so unavailable clusters never look empty.

## Parameters

### signal

`AbortSignal`

### options

[`EventWatchOptions`](../interfaces/EventWatchOptions.md)

## Returns

`Promise`\<readonly [`FleetObservation`](../../type-aliases/FleetObservation.md)\<[`ClusterResource`](../../interfaces/ClusterResource.md)[]\>[]\>
