# Class: ACMEAccounts

Defined in: [src/resources/certificates/index.ts:182](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L182)

Explicit native ACME account lifecycle; this contacts the CA through Proxmox.

## Methods

### configure()

> **configure**(`name`, `config?`, `options?`): `Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

Defined in: [src/resources/certificates/index.ts:239](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L239)

Updates contacts, or explicitly refreshes metadata when contact is omitted.

#### Parameters

##### name

`string`

##### config?

###### contact?

`string`

New native contact list; omit to refresh.

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

***

### create()

> **create**(`name`, `config`, `options?`): `Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

Defined in: [src/resources/certificates/index.ts:206](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L206)

Registers an account once; EAB fields must be supplied together and ToS acceptance is explicit.

#### Parameters

##### name

`string`

##### config

[`ACMEAccountConfig`](../interfaces/ACMEAccountConfig.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

***

### delete()

> **delete**(`name`, `options?`): `Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

Defined in: [src/resources/certificates/index.ts:256](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L256)

Deactivates the account at its CA explicitly; not a local credential-file deletion.

#### Parameters

##### name

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

***

### info()

> **info**(`name`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/certificates/index.ts:196](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L196)

Reads native account metadata, which remains caller-owned and potentially sensitive.

#### Parameters

##### name

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/certificates/index.ts:189](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L189)

Lists account names without retrieving private account keys.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
