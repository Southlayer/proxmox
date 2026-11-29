# Class: LXCProvisioningBuilder

Defined in: [src/resources/provisioning/builders.ts:171](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L171)

Native LXC-specific provisioning builder; never assumes Cloud-Init or QEMU Guest Agent support.

## Constructors

### Constructor

> **new LXCProvisioningBuilder**(): `LXCProvisioningBuilder`

#### Returns

`LXCProvisioningBuilder`

## Methods

### build()

> **build**(): [`LXCProvisioningPlan`](../interfaces/LXCProvisioningPlan.md)

Defined in: [src/resources/provisioning/builders.ts:286](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L286)

Produces a validated independent native plan; construction/build has no network or file I/O.

#### Returns

[`LXCProvisioningPlan`](../interfaces/LXCProvisioningPlan.md)

***

### clone()

> **clone**(`vmid`, `options?`): `this`

Defined in: [src/resources/provisioning/builders.ts:205](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L205)

Selects native cloning instead of template extraction, preserving full/linked options.

#### Parameters

##### vmid

`number`

##### options?

`Omit`\<[`LXCCloneOptions`](../interfaces/LXCCloneOptions.md), `"signal"` \| `"target"`\> = `{}`

#### Returns

`this`

***

### configure()

> **configure**(`config`): `this`

Defined in: [src/resources/provisioning/builders.ts:215](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L215)

Merges native container-specific configuration defensively.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

#### Returns

`this`

***

### cores()

> **cores**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:232](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L232)

Sets configured CPU cores.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### features()

> **features**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:258](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L258)

Sets native supported container features through the existing builder.

#### Parameters

##### value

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

Defined in: [src/resources/provisioning/builders.ts:220](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L220)

Sets hostname using the existing validated container builder.

#### Parameters

##### value

`string`

#### Returns

`this`

***

### interface()

> **interface**(`index`, `value`): `this`

Defined in: [src/resources/provisioning/builders.ts:251](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L251)

Sets native container networking, including typed IPv4/IPv6/VLAN/DNS semantics.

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

Defined in: [src/resources/provisioning/builders.ts:224](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L224)

Sets cgroup/native configured RAM MiB.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### mount()

> **mount**(`index`, `value`): `this`

Defined in: [src/resources/provisioning/builders.ts:244](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L244)

Configures a native mount point without modifying host mounts or kernel state.

#### Parameters

##### index

`number`

##### value

`string` \| [`LXCVolume`](../interfaces/LXCVolume.md)

#### Returns

`this`

***

### pool()

> **pool**(`id`): `this`

Defined in: [src/resources/provisioning/builders.ts:270](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L270)

Sets native pool membership during creation or cloning.

#### Parameters

##### id

`string`

#### Returns

`this`

***

### rootfs()

> **rootfs**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:240](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L240)

Sets root storage through the shared native LXC volume serializer.

#### Parameters

##### value

`string` \| [`LXCVolume`](../interfaces/LXCVolume.md)

#### Returns

`this`

***

### start()

> **start**(`enabled`): `this`

Defined in: [src/resources/provisioning/builders.ts:278](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L278)

Authorizes startup explicitly, separately from creation.

#### Parameters

##### enabled

`boolean`

#### Returns

`this`

***

### storage()

> **storage**(`id`): `this`

Defined in: [src/resources/provisioning/builders.ts:262](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L262)

Sets native template/clone storage.

#### Parameters

##### id

`string`

#### Returns

`this`

***

### swap()

> **swap**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:228](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L228)

Sets swap MiB; zero is preserved.

#### Parameters

##### value

`number`

#### Returns

`this`

***

### template()

> **template**(`volume`): `this`

Defined in: [src/resources/provisioning/builders.ts:196](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L196)

Selects a native template archive; no download is performed.

#### Parameters

##### volume

`string`

#### Returns

`this`

***

### unprivileged()

> **unprivileged**(`value`): `this`

Defined in: [src/resources/provisioning/builders.ts:236](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L236)

Explicitly sets user namespace isolation.

#### Parameters

##### value

`boolean`

#### Returns

`this`

***

### vmid()

> **vmid**(`vmid`): `this`

Defined in: [src/resources/provisioning/builders.ts:190](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/builders.ts#L190)

Selects an explicit new container ID without reserving it.

#### Parameters

##### vmid

`number`

#### Returns

`this`
