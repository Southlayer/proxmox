# Class: ACLs

Defined in: [src/resources/access/index.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L33)

Native ACL assignments; never substitutes for application tenant authorization.

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/index.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L44)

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

Defined in: [src/resources/access/index.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L48)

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

Defined in: [src/resources/access/index.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/index.ts#L37)

Lists assignments visible to the authenticated caller.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
