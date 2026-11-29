# Class: VMConfigBuilder

Defined in: [src/resources/qemu/builder.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L67)

Pure fluent native QEMU config builder. Setters mutate only this builder; build/from
defensively snapshot all fields. No I/O, timers, host capability detection or guest reboot.
Setters return this builder for chaining and validate atomically; native compounds
require application validation when passed as ordinary strings.

## Throws

For invalid units, fields, ranges or native collisions.

## Example

```ts
const config = new VMConfigBuilder().name('web-01').cpu(cpu.host(4))
  .memory(memory.gib(8)).disk(disk.scsi(0, {storage: 'local-lvm', size: '40G'})).build();
```

## Constructors

### Constructor

> **new VMConfigBuilder**(): `VMConfigBuilder`

Defined in: [src/resources/qemu/builder.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L82)

Creates an empty pure builder without implicit configuration defaults.

#### Returns

`VMConfigBuilder`

## Methods

### balloon()

> **balloon**(`mib`): `this`

Defined in: [src/resources/qemu/builder.ts:135](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L135)

Sets balloon minimum in MiB; zero disables ballooning. Must not exceed configured RAM.

#### Parameters

##### mib

`number`

#### Returns

`this`

***

### bios()

> **bios**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:143](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L143)

Selects legacy SeaBIOS or UEFI OVMF; does not implicitly allocate an EFI vars disk.

#### Parameters

##### value

`"seabios"` \| `"ovmf"`

#### Returns

`this`

***

### bootOrder()

> **bootOrder**(...`devices`): `this`

Defined in: [src/resources/qemu/builder.ts:151](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L151)

Assigns ordered disk/NIC boot slots; duplicates and invalid slots are rejected.

#### Parameters

##### devices

...`string`[]

#### Returns

`this`

***

### build()

> **build**(): [`VMConfig`](../interfaces/VMConfig.md)

Defined in: [src/resources/qemu/builder.ts:261](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L261)

Returns a defensive snapshot; mutating it never changes this builder or other snapshots.

#### Returns

[`VMConfig`](../interfaces/VMConfig.md)

Validated native configuration, including a separate copied native field map.

#### Throws

If the current configuration is invalid.

***

### cpu()

> **cpu**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L108)

Assigns CPU topology; omitted sockets default to one for this explicit setter.

#### Parameters

##### value

[`CPUConfig`](../interfaces/CPUConfig.md)

#### Returns

`this`

***

### description()

> **description**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L104)

Stores notes verbatim; descriptions may be sensitive and are never automatically logged.

#### Parameters

##### value

`string`

#### Returns

`this`

***

### disk()

> **disk**(`entry`): `this`

Defined in: [src/resources/qemu/builder.ts:164](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L164)

Assigns one disk slot using the authoritative disk serializer; no allocation occurs here.

#### Parameters

##### entry

[`DiskEntry`](../interfaces/DiskEntry.md)

#### Returns

`this`

***

### guestAgent()

> **guestAgent**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:184](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L184)

Enables/configures QGA communication only; never installs a guest agent.

#### Parameters

##### value

`boolean` \| [`GuestAgentConfig`](../interfaces/GuestAgentConfig.md)

#### Returns

`this`

***

### interface()

> **interface**(`entry`): `this`

Defined in: [src/resources/qemu/builder.ts:171](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L171)

Assigns a complete NIC slot; adding it does not implicitly enable a cluster firewall.

#### Parameters

##### entry

[`NetworkEntry`](../interfaces/NetworkEntry.md)

#### Returns

`this`

***

### machine()

> **machine**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L147)

Selects an installed native machine type/property string; no remote support is inferred.

#### Parameters

##### value

`string`

#### Returns

`this`

***

### memory()

> **memory**(`mib`): `this`

Defined in: [src/resources/qemu/builder.ts:131](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L131)

Sets RAM in exact MiB; memory.gib()/size() provide explicit conversions. Minimum 16 MiB.

#### Parameters

##### mib

`number`

#### Returns

`this`

***

### name()

> **name**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:94](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L94)

Assigns a DNS-style name; upstream enforces DNS rules, SDK rejects invalid separators.

#### Parameters

##### value

`string`

#### Returns

`this`

***

### native()

> **native**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:246](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L246)

Merges explicitly unwrapped native scalar options. Duplicate ownership is rejected.
Use ordinary typed fields for supported keys; no endpoint/control fields may be injected.

#### Parameters

##### value

[`Parameters`](../type-aliases/Parameters.md)

#### Returns

`this`

***

### numa()

> **numa**(`enabled?`): `this`

Defined in: [src/resources/qemu/builder.ts:139](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L139)

Enables/disables NUMA emulation; explicit false is retained.

#### Parameters

##### enabled?

`boolean` = `true`

#### Returns

`this`

***

### onBoot()

> **onBoot**(`enabled`): `this`

Defined in: [src/resources/qemu/builder.ts:235](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L235)

Controls automatic start on node boot; does not start the VM immediately.

#### Parameters

##### enabled

`boolean`

#### Returns

`this`

***

### pci()

> **pci**(`index`, `config`): `this`

Defined in: [src/resources/qemu/builder.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L70)

Adds a typed PCI/GPU/mediated device definition without host setup.

#### Parameters

##### index

`number`

##### config

[`PCIPassthrough`](../interfaces/PCIPassthrough.md)

#### Returns

`this`

***

### scsiController()

> **scsiController**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:239](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L239)

Selects a verified SCSI controller; no disks are created implicitly.

#### Parameters

##### value

`NonNullable`\<`"lsi"` \| `"lsi53c810"` \| `"virtio-scsi-pci"` \| `"virtio-scsi-single"` \| `"megasas"` \| `"pvscsi"` \| `undefined`\>

#### Returns

`this`

***

### startup()

> **startup**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:219](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L219)

Configures startup/shutdown ordering and delays in seconds.

#### Parameters

##### value

[`StartupConfig`](../interfaces/StartupConfig.md)

#### Returns

`this`

***

### tags()

> **tags**(...`values`): `this`

Defined in: [src/resources/qemu/builder.ts:207](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L207)

Assigns validated tags in native semicolon form; empty input clears the tag string.

#### Parameters

##### values

...`string`[]

#### Returns

`this`

***

### usb()

> **usb**(`index`, `config`): `this`

Defined in: [src/resources/qemu/builder.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L76)

Adds a typed USB assignment/redirection without host setup.

#### Parameters

##### index

`number`

##### config

[`USBPassthrough`](../interfaces/USBPassthrough.md)

#### Returns

`this`

***

### from()

> `static` **from**(`config`): `VMConfigBuilder`

Defined in: [src/resources/qemu/builder.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L84)

Copies a reusable preset; subsequent changes do not mutate the supplied object.

#### Parameters

##### config

[`VMConfig`](../interfaces/VMConfig.md)

#### Returns

`VMConfigBuilder`
