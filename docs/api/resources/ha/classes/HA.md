# Class: HA

Defined in: [src/resources/ha/index.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L58)

Native cluster HA facade; Proxmox owns placement, recovery and scheduling.

## Properties

### groups

> `readonly` **groups**: [`HAGroups`](../../../@southlayer/proxmox/classes/HAGroups.md)

Defined in: [src/resources/ha/index.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L59)

Legacy native groups; no implicit migration to rules.

***

### resources

> `readonly` **resources**: [`HAResources`](HAResources.md)

Defined in: [src/resources/ha/index.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L60)

Inert native resource collection.

***

### rules

> `readonly` **rules**: [`HARules`](../../../@southlayer/proxmox/classes/HARules.md)

Defined in: [src/resources/ha/index.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L61)

Inert native affinity-rule collection; version/backend prerequisites apply.

## Methods

### maintenance()

> **maintenance**(`node`, `enabled`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/index.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L76)

Requests node maintenance explicitly; acknowledgement is not evacuation completion. Requires Sys.Modify on /.

#### Parameters

##### node

`string`

##### enabled

`boolean`

##### options?

[`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### status()

> **status**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/ha/index.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L69)

Reads quorum/master/LRM/service evidence; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
