# Class: LXCConfigBuilder

Defined in: [src/resources/lxc/configuration.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L104)

In-memory container builder; build never performs I/O and returns an independent snapshot.

## Constructors

### Constructor

> **new LXCConfigBuilder**(`config?`): `LXCConfigBuilder`

Defined in: [src/resources/lxc/configuration.ts:107](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L107)

Copies an optional preset without mutating it.

#### Parameters

##### config?

[`LXCConfig`](../interfaces/LXCConfig.md) = `{}`

#### Returns

`LXCConfigBuilder`

## Methods

### build()

> **build**(): [`LXCConfig`](../interfaces/LXCConfig.md)

Defined in: [src/resources/lxc/configuration.ts:156](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L156)

Returns a fresh snapshot without file or network I/O.

#### Returns

[`LXCConfig`](../interfaces/LXCConfig.md)

***

### configure()

> **configure**(`config`): `this`

Defined in: [src/resources/lxc/configuration.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L115)

Merges a validated configuration patch; slot maps replace the corresponding preset maps.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

#### Returns

`this`

***

### cores()

> **cores**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L132)

Sets the native core allocation.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### hostname()

> **hostname**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:120](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L120)

Sets the container hostname.

#### Parameters

##### value

`string`

#### Returns

`this`

***

### interface()

> **interface**(`index`, `value`): `this`

Defined in: [src/resources/lxc/configuration.ts:144](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L144)

Sets a native network interface compound including name, IP and optional bridge/VLAN.

#### Parameters

##### index

`number`

##### value

`string`

#### Returns

`this`

***

### memory()

> **memory**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L124)

Sets memory in MiB.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### mount()

> **mount**(`index`, `value`): `this`

Defined in: [src/resources/lxc/configuration.ts:150](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L150)

Sets a native mount compound; bind mounts require privileged host access.

#### Parameters

##### index

`number`

##### value

`string`

#### Returns

`this`

***

### rootfs()

> **rootfs**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L140)

Sets root filesystem storage using an explicit native compound.

#### Parameters

##### value

`string`

#### Returns

`this`

***

### swap()

> **swap**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L128)

Sets swap in MiB; preserves zero.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### unprivileged()

> **unprivileged**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:136](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L136)

Sets user namespace isolation; changing an existing container remains subject to native restrictions.

#### Parameters

##### value

`boolean`

#### Returns

`this`

***

### from()

> `static` **from**(`config`): `LXCConfigBuilder`

Defined in: [src/resources/lxc/configuration.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L111)

Creates an independent builder from a preset.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

#### Returns

`LXCConfigBuilder`
