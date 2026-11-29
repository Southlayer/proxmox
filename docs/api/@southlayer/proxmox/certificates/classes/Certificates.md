# Class: Certificates

Defined in: [src/resources/certificates/index.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L60)

Node certificate administration; privileges and connectivity impact remain explicit.

## Methods

### configureACME()

> **configureACME**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/certificates/index.ts:153](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L153)

Configures native ACME account/domain compounds without ordering a certificate or restarting services.

#### Parameters

##### config

###### acme?

`string`

Native account/domain compound.

###### digest?

`string`

Optimistic native config digest.

###### domains?

`Readonly`\<`Record`\<`string`, `string`\>\>

Native domain slots 0–4.

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### install()

> **install**(`config`, `options?`): `Promise`\<[`CertificateInfo`](../interfaces/CertificateInfo.md)\>

Defined in: [src/resources/certificates/index.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L77)

Installs an explicit certificate chain/key; requires Sys.Modify on node certificates.

#### Parameters

##### config

[`CertificateInstall`](../interfaces/CertificateInstall.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CertificateInfo`](../interfaces/CertificateInfo.md)\>

***

### list()

> **list**(`options?`): `Promise`\<[`CertificateInfo`](../interfaces/CertificateInfo.md)[]\>

Defined in: [src/resources/certificates/index.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L70)

Reads native certificate metadata/PEM observations; requires authentication, not implicit trust.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CertificateInfo`](../interfaces/CertificateInfo.md)[]\>

***

### order()

> **order**(`options?`): `Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

Defined in: [src/resources/certificates/index.ts:123](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L123)

Orders a native ACME certificate and returns its task; native worker restarts pveproxy.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

***

### remove()

> **remove**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/certificates/index.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L111)

Removes the custom chain/key. Optional restart is explicit and can interrupt management access.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### renew()

> **renew**(`options?`): `Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>

Defined in: [src/resources/certificates/index.ts:138](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L138)

Renews native ACME certificate; the remote worker can restart pveproxy and break local waiting.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md)\>
