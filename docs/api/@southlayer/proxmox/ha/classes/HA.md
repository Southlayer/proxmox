# Class: HA

Defined in: [src/resources/ha/index.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L56)

Native cluster HA facade; Proxmox owns placement, recovery and scheduling.

## Properties

### resources

> `readonly` **resources**: [`HAResources`](HAResources.md)

Defined in: [src/resources/ha/index.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L57)

Inert native resource collection.

***

### rules

> `readonly` **rules**: [`HARules`](HARules.md)

Defined in: [src/resources/ha/index.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L58)

Inert native affinity-rule collection; version/backend prerequisites apply.

## Methods

### maintenance()

> **maintenance**(`node`, `enabled`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/index.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L72)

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

Defined in: [src/resources/ha/index.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L65)

Reads quorum/master/LRM/service evidence; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
