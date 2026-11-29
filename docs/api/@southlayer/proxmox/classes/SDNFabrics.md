# Class: SDNFabrics

Defined in: [src/resources/sdn/fabrics.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L22)

Native SDN Fabric collection; changes are pending until explicit existing sdn.apply().

## Methods

### all()

> **all**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/sdn/fabrics.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L36)

Returns both native Fabric and node records, preserving version-specific fields.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### create()

> **create**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/sdn/fabrics.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L49)

Creates pending native configuration explicitly; never changes host kernel parameters or restarts services.

#### Parameters

##### id

`string`

##### config

[`FabricConfig`](../interfaces/FabricConfig.md)

##### options?

[`FabricWriteOptions`](../interfaces/FabricWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### get()

> **get**(`id`): [`SDNFabric`](SDNFabric.md)

Defined in: [src/resources/sdn/fabrics.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L45)

Creates an inert Fabric handle; does not acquire a lock or apply configuration.

#### Parameters

##### id

`string`

#### Returns

[`SDNFabric`](SDNFabric.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/sdn/fabrics.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L26)

Lists desired/running/pending Fabric records with native pending field placement retained.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### nodes()

> **nodes**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/sdn/fabrics.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L62)

Lists all node definitions, bounded by the normal native HTTP response limit.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
