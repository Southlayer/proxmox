# Class: LXCConfigBuilder

Defined in: [src/resources/lxc/configuration.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L108)

In-memory container builder; build never performs I/O and returns an independent snapshot.

## Constructors

### Constructor

> **new LXCConfigBuilder**(`config?`): `LXCConfigBuilder`

Defined in: [src/resources/lxc/configuration.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L111)

Copies an optional preset without mutating it.

#### Parameters

##### config?

[`LXCConfig`](../interfaces/LXCConfig.md) = `{}`

#### Returns

`LXCConfigBuilder`

## Methods

### build()

> **build**(): [`LXCConfig`](../interfaces/LXCConfig.md)

Defined in: [src/resources/lxc/configuration.ts:235](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L235)

Returns a fresh snapshot without file or network I/O.

#### Returns

[`LXCConfig`](../interfaces/LXCConfig.md)

***

### configure()

> **configure**(`config`): `this`

Defined in: [src/resources/lxc/configuration.ts:119](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L119)

Merges a validated configuration patch; slot maps replace the corresponding preset maps.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

#### Returns

`this`

***

### cores()

> **cores**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:136](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L136)

Sets the native core allocation.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### cpuLimit()

> **cpuLimit**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L203)

Sets native CPU time limit; zero means unlimited.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### cpuUnits()

> **cpuUnits**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:207](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L207)

Sets native CPU scheduler weight; upstream cgroup clamping remains authoritative.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### dns()

> **dns**(`nameservers`, `searchdomain?`): `this`

Defined in: [src/resources/lxc/configuration.ts:171](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L171)

Configures explicit native resolver IPs and optional search domains.

#### Parameters

##### nameservers

readonly `string`[]

##### searchdomain?

`string`

#### Returns

`this`

***

### features()

> **features**(`config`): `this`

Defined in: [src/resources/lxc/configuration.ts:211](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L211)

Sets explicit native feature flags; no host feature preparation occurs.

#### Parameters

##### config

###### force_rw_sys?

`boolean`

Writable sysfs policy.

###### fuse?

`boolean`

FUSE support.

###### keyctl?

`boolean`

Unprivileged keyctl support.

###### mknod?

`boolean`

Native mknod permission.

###### nesting?

`boolean`

Nested container support.

#### Returns

`this`

***

### hostname()

> **hostname**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L124)

Sets the container hostname.

#### Parameters

##### value

`string`

#### Returns

`this`

***

### interface()

> **interface**(`index`, `value`): `this`

Defined in: [src/resources/lxc/configuration.ts:151](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L151)

Sets a native network interface compound including name, IP and optional bridge/VLAN.

#### Parameters

##### index

`number`

##### value

`string` \| [`LXCNetwork`](../interfaces/LXCNetwork.md)

#### Returns

`this`

***

### memory()

> **memory**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L128)

Sets memory in MiB.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### mount()

> **mount**(`index`, `value`): `this`

Defined in: [src/resources/lxc/configuration.ts:161](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L161)

Sets a native mount compound; bind mounts require privileged host access.

#### Parameters

##### index

`number`

##### value

`string` \| [`LXCVolume`](../interfaces/LXCVolume.md)

#### Returns

`this`

***

### rootfs()

> **rootfs**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:144](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L144)

Sets root filesystem storage using an explicit native compound.

#### Parameters

##### value

`string` \| [`LXCVolume`](../interfaces/LXCVolume.md)

#### Returns

`this`

***

### startup()

> **startup**(`config`): `this`

Defined in: [src/resources/lxc/configuration.ts:187](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L187)

Configures native startup order and delays in seconds.

#### Parameters

##### config

###### down?

`number`

Shutdown grace, seconds.

###### order?

`number`

Native order.

###### up?

`number`

Delay after start, seconds.

#### Returns

`this`

***

### swap()

> **swap**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L132)

Sets swap in MiB; preserves zero.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### unprivileged()

> **unprivileged**(`value`): `this`

Defined in: [src/resources/lxc/configuration.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L140)

Sets user namespace isolation; changing an existing container remains subject to native restrictions.

#### Parameters

##### value

`boolean`

#### Returns

`this`

***

### from()

> `static` **from**(`config`): `LXCConfigBuilder`

Defined in: [src/resources/lxc/configuration.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/configuration.ts#L115)

Creates an independent builder from a preset.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

#### Returns

`LXCConfigBuilder`
