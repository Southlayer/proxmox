# Class: SDNFabric

Defined in: [src/resources/sdn/fabrics.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L75)

Native Fabric configuration and node membership.

## Accessors

### nodes

#### Get Signature

> **get** **nodes**(): [`SDNFabricNodes`](SDNFabricNodes.md)

Defined in: [src/resources/sdn/fabrics.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L84)

Native Fabric-specific node definitions; handle creation performs no I/O.

##### Returns

[`SDNFabricNodes`](SDNFabricNodes.md)

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/sdn/fabrics.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L97)

Updates only specified native fields; protocol/zone constraints remain native and apply is separate.

#### Parameters

##### config

[`FabricConfig`](../interfaces/FabricConfig.md)

##### options?

[`FabricWriteOptions`](../interfaces/FabricWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/sdn/fabrics.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L111)

Deletes pending Fabric config; pinned delete schema advertises no digest/lock-token controls.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/sdn/fabrics.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L88)

Reads desired native Fabric configuration, including native digest.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>
