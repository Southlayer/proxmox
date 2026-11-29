# Interface: EventSnapshot

Defined in: [src/resources/events/sources.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L29)

One finite native collection with explicit source-level missing evidence.

## Properties

### resources

> **resources**: [`EventResource`](EventResource.md)[]

Defined in: [src/resources/events/sources.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L30)

Safe source/resource comparison projections.

***

### unavailableScopes

> **unavailableScopes**: `string`[]

Defined in: [src/resources/events/sources.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/events/sources.ts#L31)

Failed detail source scopes; previous observations remain retained for these scopes.
