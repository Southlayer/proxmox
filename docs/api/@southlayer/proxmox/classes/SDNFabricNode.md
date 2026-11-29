# Class: SDNFabricNode

Defined in: [src/resources/sdn/fabrics.ts:160](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L160)

Existing node definition in one native Fabric.

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/sdn/fabrics.ts:177](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L177)

Updates pending native protocol/node options explicitly.

#### Parameters

##### config

[`FabricNodeConfig`](../interfaces/FabricNodeConfig.md)

##### options?

[`FabricWriteOptions`](../interfaces/FabricWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/sdn/fabrics.ts:194](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L194)

Removes only the native pending definition; existing native apply remains separate.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/sdn/fabrics.ts:168](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabrics.ts#L168)

Reads native node definition and config digest.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>
