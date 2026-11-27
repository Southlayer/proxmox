# Class: SDNIPAMs

Defined in: [src/resources/sdn/ipam.ts:159](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L159)

Native IPAM backend discovery and configuration; contains no independent IPAM database.

## Constructors

### Constructor

> **new SDNIPAMs**(`scope`): `SDNIPAMs`

Defined in: [src/resources/sdn/ipam.ts:161](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L161)

Retains existing authenticated scope without discovery.

#### Parameters

##### scope

`NetworkScope`

#### Returns

`SDNIPAMs`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:175](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L175)

Explicitly configures a native backend, without installing services or SDK dependencies.

#### Parameters

##### config

[`IPAMConfiguration`](../type-aliases/IPAMConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### get()

> **get**(`id`): [`SDNIPAM`](SDNIPAM.md)

Defined in: [src/resources/sdn/ipam.ts:171](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L171)

Creates a lazy native backend handle.

#### Parameters

##### id

`string`

#### Returns

[`SDNIPAM`](SDNIPAM.md)

---

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/ipam.ts:163](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L163)

Lists ACL-filtered native backends, without requesting external backend URLs.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
