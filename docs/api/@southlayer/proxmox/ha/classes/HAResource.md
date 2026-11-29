# Class: HAResource

Defined in: [src/resources/ha/index.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L115)

One native HA registration, independent of a node-scoped guest handle.

## Properties

### sid

> `readonly` **sid**: `string`

Defined in: [src/resources/ha/index.ts:119](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L119)

Explicit vm:VMID or ct:VMID.

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/index.ts:130](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L130)

Updates native desired state; no SDK failover loop or convergence guarantee.

#### Parameters

##### config

[`HAConfig`](../interfaces/HAConfig.md)

##### options?

[`HAWriteOptions`](../interfaces/HAWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/index.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L140)

Removes HA registration only; does not delete the guest.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ha/index.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L124)

Reads desired resource policy and config digest.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### migrate()

> **migrate**(`node`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/index.ts:144](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L144)

Requests native online migration; returns native acknowledgement, not a task or completed relocation.

#### Parameters

##### node

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### relocate()

> **relocate**(`node`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/index.ts:152](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L152)

Requests stop-and-start relocation; native affinity can affect other resources.

#### Parameters

##### node

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>
