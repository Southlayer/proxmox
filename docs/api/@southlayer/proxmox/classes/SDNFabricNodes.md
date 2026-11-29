# Class: SDNFabricNodes

Defined in: [src/resources/sdn/fabrics.ts:120](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L120)

Fabric-specific native nodes; node configuration requires additional Sys.Modify privileges.

## Methods

### create()

> **create**(`node`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/sdn/fabrics.ts:142](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L142)

Explicitly creates a pending native node definition; internal WireGuard key handling remains native.

#### Parameters

##### node

`string`

##### config

[`FabricNodeConfig`](../interfaces/FabricNodeConfig.md)

##### options?

[`FabricWriteOptions`](../interfaces/FabricWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### get()

> **get**(`node`): [`SDNFabricNode`](SDNFabricNode.md)

Defined in: [src/resources/sdn/fabrics.ts:137](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L137)

Creates an inert native node definition handle.

#### Parameters

##### node

`string`

#### Returns

[`SDNFabricNode`](SDNFabricNode.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/sdn/fabrics.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L127)

Lists desired/running/pending node definitions within this Fabric.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
