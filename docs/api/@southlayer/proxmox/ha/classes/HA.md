# Class: HA

Defined in: src/resources/ha/index.ts:56

Native cluster HA facade; Proxmox owns placement, recovery and scheduling.

## Properties

### resources

> `readonly` **resources**: [`HAResources`](HAResources.md)

Defined in: src/resources/ha/index.ts:57

Inert native resource collection.

***

### rules

> `readonly` **rules**: [`HARules`](HARules.md)

Defined in: src/resources/ha/index.ts:58

Inert native affinity-rule collection; version/backend prerequisites apply.

## Methods

### maintenance()

> **maintenance**(`node`, `enabled`, `options?`): `Promise`\<`unknown`\>

Defined in: src/resources/ha/index.ts:72

Requests node maintenance explicitly; acknowledgement is not evacuation completion. Requires Sys.Modify on /.

#### Parameters

##### node

`string`

##### enabled

`boolean`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### status()

> **status**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: src/resources/ha/index.ts:65

Reads quorum/master/LRM/service evidence; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
