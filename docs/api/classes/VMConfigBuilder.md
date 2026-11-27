# Class: VMConfigBuilder

Defined in: [src/resources/qemu/builder.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L58)

Pure fluent native QEMU config builder. Setters mutate only this builder; build/from
defensively snapshot all fields. No I/O, timers, host capability detection or guest reboot.
Setters return this builder for chaining and validate atomically; native compounds
require application validation when passed as ordinary strings.

## Throws

For invalid units, fields, ranges or native collisions.

## Example

```ts
const config = new VMConfigBuilder()
  .name("web-01")
  .cpu(cpu.host(4))
  .memory(memory.gib(8))
  .disk(disk.scsi(0, { storage: "local-lvm", size: "40G" }))
  .build();
```

## Constructors

### Constructor

> **new VMConfigBuilder**(): `VMConfigBuilder`

Defined in: [src/resources/qemu/builder.ts:61](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L61)

Creates an empty pure builder without implicit configuration defaults.

#### Returns

`VMConfigBuilder`

## Methods

### balloon()

> **balloon**(`mib`): `this`

Defined in: [src/resources/qemu/builder.ts:114](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L114)

Sets balloon minimum in MiB; zero disables ballooning. Must not exceed configured RAM.

#### Parameters

##### mib

`number`

#### Returns

`this`

---

### bios()

> **bios**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:122](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L122)

Selects legacy SeaBIOS or UEFI OVMF; does not implicitly allocate an EFI vars disk.

#### Parameters

##### value

`"seabios"` \| `"ovmf"`

#### Returns

`this`

---

### bootOrder()

> **bootOrder**(...`devices`): `this`

Defined in: [src/resources/qemu/builder.ts:130](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L130)

Assigns ordered disk/NIC boot slots; duplicates and invalid slots are rejected.

#### Parameters

##### devices

...`string`[]

#### Returns

`this`

---

### build()

> **build**(): [`VMConfig`](../interfaces/VMConfig.md)

Defined in: [src/resources/qemu/builder.ts:240](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L240)

Returns a defensive snapshot; mutating it never changes this builder or other snapshots.

#### Returns

[`VMConfig`](../interfaces/VMConfig.md)

Validated native configuration, including a separate copied native field map.

#### Throws

If the current configuration is invalid.

---

### cpu()

> **cpu**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:87](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L87)

Assigns CPU topology; omitted sockets default to one for this explicit setter.

#### Parameters

##### value

[`CPUConfig`](../interfaces/CPUConfig.md)

#### Returns

`this`

---

### description()

> **description**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L83)

Stores notes verbatim; descriptions may be sensitive and are never automatically logged.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### disk()

> **disk**(`entry`): `this`

Defined in: [src/resources/qemu/builder.ts:143](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L143)

Assigns one disk slot using the authoritative disk serializer; no allocation occurs here.

#### Parameters

##### entry

[`DiskEntry`](../interfaces/DiskEntry.md)

#### Returns

`this`

---

### guestAgent()

> **guestAgent**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:163](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L163)

Enables/configures QGA communication only; never installs a guest agent.

#### Parameters

##### value

`boolean` \| [`GuestAgentConfig`](../interfaces/GuestAgentConfig.md)

#### Returns

`this`

---

### interface()

> **interface**(`entry`): `this`

Defined in: [src/resources/qemu/builder.ts:150](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L150)

Assigns a complete NIC slot; adding it does not implicitly enable a cluster firewall.

#### Parameters

##### entry

[`NetworkEntry`](../interfaces/NetworkEntry.md)

#### Returns

`this`

---

### machine()

> **machine**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:126](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L126)

Selects an installed native machine type/property string; no remote support is inferred.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### memory()

> **memory**(`mib`): `this`

Defined in: [src/resources/qemu/builder.ts:110](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L110)

Sets RAM in exact MiB; memory.gib()/size() provide explicit conversions. Minimum 16 MiB.

#### Parameters

##### mib

`number`

#### Returns

`this`

---

### name()

> **name**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:73](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L73)

Assigns a DNS-style name; upstream enforces DNS rules, SDK rejects invalid separators.

#### Parameters

##### value

`string`

#### Returns

`this`

---

### native()

> **native**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:225](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L225)

Merges explicitly unwrapped native scalar options. Duplicate ownership is rejected.
Use ordinary typed fields for supported keys; no endpoint/control fields may be injected.

#### Parameters

##### value

[`Parameters`](../type-aliases/Parameters.md)

#### Returns

`this`

---

### numa()

> **numa**(`enabled?`): `this`

Defined in: [src/resources/qemu/builder.ts:118](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L118)

Enables/disables NUMA emulation; explicit false is retained.

#### Parameters

##### enabled?

`boolean` = `true`

#### Returns

`this`

---

### onBoot()

> **onBoot**(`enabled`): `this`

Defined in: [src/resources/qemu/builder.ts:214](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L214)

Controls automatic start on node boot; does not start the VM immediately.

#### Parameters

##### enabled

`boolean`

#### Returns

`this`

---

### scsiController()

> **scsiController**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:218](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L218)

Selects a verified SCSI controller; no disks are created implicitly.

#### Parameters

##### value

`NonNullable`\<`"lsi"` \| `"lsi53c810"` \| `"virtio-scsi-pci"` \| `"virtio-scsi-single"` \| `"megasas"` \| `"pvscsi"` \| `undefined`\>

#### Returns

`this`

---

### startup()

> **startup**(`value`): `this`

Defined in: [src/resources/qemu/builder.ts:198](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L198)

Configures startup/shutdown ordering and delays in seconds.

#### Parameters

##### value

[`StartupConfig`](../interfaces/StartupConfig.md)

#### Returns

`this`

---

### tags()

> **tags**(...`values`): `this`

Defined in: [src/resources/qemu/builder.ts:186](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L186)

Assigns validated tags in native semicolon form; empty input clears the tag string.

#### Parameters

##### values

...`string`[]

#### Returns

`this`

---

### from()

> `static` **from**(`config`): `VMConfigBuilder`

Defined in: [src/resources/qemu/builder.ts:63](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L63)

Copies a reusable preset; subsequent changes do not mutate the supplied object.

#### Parameters

##### config

[`VMConfig`](../interfaces/VMConfig.md)

#### Returns

`VMConfigBuilder`
