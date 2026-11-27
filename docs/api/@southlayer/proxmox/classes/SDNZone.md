# Class: SDNZone

Defined in: [src/resources/sdn/zones.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L56)

Inert cluster-level zone handle; no permanent node-placement cache.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/zones.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L62)

Native zone identifier.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/zones.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L67)

Reads selected native configuration view, preserving all unknown fields.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/zones.ts:90](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L90)

Explicitly stages zone deletion; never deletes guest data or auto-applies.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/zones.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L77)

Stages compatible fields of the specified existing zone type; digest checks are native.

#### Parameters

##### config

[`ZoneUpdate`](../type-aliases/ZoneUpdate.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
