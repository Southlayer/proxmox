# Class: SDNZone

Defined in: [src/resources/sdn/zones.ts:54](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zones.ts#L54)

Inert cluster-level zone handle; no permanent node-placement cache.

## Constructors

### Constructor

> **new SDNZone**(`scope`, `id`): `SDNZone`

Defined in: [src/resources/sdn/zones.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zones.ts#L56)

Keeps validated local identity; no I/O.

#### Parameters

##### scope

`NetworkScope`

##### id

`string`

Native zone identifier.

#### Returns

`SDNZone`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/zones.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zones.ts#L58)

Native zone identifier.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/zones.ts:63](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zones.ts#L63)

Reads selected native configuration view, preserving all unknown fields.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

---

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/zones.ts:86](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zones.ts#L86)

Explicitly stages zone deletion; never deletes guest data or auto-applies.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/zones.ts:73](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/zones.ts#L73)

Stages compatible fields of the specified existing zone type; digest checks are native.

#### Parameters

##### config

[`ZoneUpdate`](../type-aliases/ZoneUpdate.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
