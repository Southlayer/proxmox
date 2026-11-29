# Class: ACLs

Defined in: [src/resources/access/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L34)

Native ACL assignments; never substitutes for application tenant authorization.

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/index.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L45)

Assigns roles explicitly; native privilege delegation and propagation restrictions remain authoritative.

#### Parameters

##### config

[`ACLConfig`](../../interfaces/ACLConfig.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/index.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L49)

Removes the explicit native role/principal assignments using PUT with delete=1.

#### Parameters

##### config

[`ACLConfig`](../../interfaces/ACLConfig.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/access/index.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L38)

Lists assignments visible to the authenticated caller.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
