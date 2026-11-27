# Class: HostNetworkInterface

Defined in: [src/resources/nodes/network.ts:122](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L122)

Lazy host interface handle; all mutations are explicit and potentially operationally sensitive.

## Constructors

### Constructor

> **new HostNetworkInterface**(`scope`, `node`, `iface`): `HostNetworkInterface`

Defined in: [src/resources/nodes/network.ts:124](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L124)

Validates identity without requests or native existence assumptions.

#### Parameters

##### scope

`NetworkScope`

##### node

`string`

##### iface

`string`

Native interface identity.

#### Returns

`HostNetworkInterface`

## Properties

### iface

> `readonly` **iface**: `string`

Defined in: [src/resources/nodes/network.ts:127](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L127)

Native interface identity.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`HostNetworkInfo`](../interfaces/HostNetworkInfo.md)\>

Defined in: [src/resources/nodes/network.ts:133](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L133)

Reads native desired interface configuration; applied/pending distinctions remain in raw metadata.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`HostNetworkInfo`](../interfaces/HostNetworkInfo.md)\>

---

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/nodes/network.ts:160](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L160)

Explicitly stages interface deletion; never reloads host networking.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/nodes/network.ts:143](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/nodes/network.ts#L143)

Stages native interface changes. No digest is exposed by this upstream API; coordinate writers externally.

#### Parameters

##### config

`Omit`\<[`HostNetworkConfiguration`](../interfaces/HostNetworkConfiguration.md), `"iface"`\>

##### options?

[`HostNetworkWriteOptions`](../interfaces/HostNetworkWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
