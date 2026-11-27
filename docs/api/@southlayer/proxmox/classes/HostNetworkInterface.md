# Class: HostNetworkInterface

Defined in: [src/resources/nodes/network.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L124)

Lazy host interface handle; all mutations are explicit and potentially operationally sensitive.

## Properties

### iface

> `readonly` **iface**: `string`

Defined in: [src/resources/nodes/network.ts:131](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L131)

Native interface identity.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`HostNetworkInfo`](../interfaces/HostNetworkInfo.md)\>

Defined in: [src/resources/nodes/network.ts:137](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L137)

Reads native desired interface configuration; applied/pending distinctions remain in raw metadata.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`HostNetworkInfo`](../interfaces/HostNetworkInfo.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/nodes/network.ts:164](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L164)

Explicitly stages interface deletion; never reloads host networking.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/nodes/network.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/network.ts#L147)

Stages native interface changes. No digest is exposed by this upstream API; coordinate writers externally.

#### Parameters

##### config

`Omit`\<[`HostNetworkConfiguration`](../interfaces/HostNetworkConfiguration.md), `"iface"`\>

##### options?

[`HostNetworkWriteOptions`](../interfaces/HostNetworkWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
