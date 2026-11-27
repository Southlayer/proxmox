# Class: SDNIPAMs

Defined in: [src/resources/sdn/ipam.ts:159](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L159)

Native IPAM backend discovery and configuration; contains no independent IPAM database.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:177](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L177)

Explicitly configures a native backend, without installing services or SDK dependencies.

#### Parameters

##### config

[`IPAMConfiguration`](../type-aliases/IPAMConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`id`): [`SDNIPAM`](SDNIPAM.md)

Defined in: [src/resources/sdn/ipam.ts:173](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L173)

Creates a lazy native backend handle.

#### Parameters

##### id

`string`

#### Returns

[`SDNIPAM`](SDNIPAM.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/ipam.ts:165](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L165)

Lists ACL-filtered native backends, without requesting external backend URLs.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
