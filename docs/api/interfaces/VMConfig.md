# Interface: VMConfig

Defined in: [src/resources/qemu/types.ts:5](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L5)

Documented scalar QEMU parameters; dynamic compound fields are serialized strings.

## Indexable

> \[`disk`: `` `scsi${number}` ``\]: `string`

Native disk property string.

> \[`disk`: `` `sata${number}` ``\]: `string`

Native SATA disk property string.

> \[`disk`: `` `ide${number}` ``\]: `string`

Native IDE disk property string.

> \[`disk`: `` `virtio${number}` ``\]: `string`

Native VirtIO disk property string.

> \[`nic`: `` `net${number}` ``\]: `string`

Native NIC property string.

## Properties

### agent?

> `optional` **agent?**: `string`

Defined in: [src/resources/qemu/types.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L29)

Native guest-agent property string. Does not install an agent in the guest.

---

### balloon?

> `optional` **balloon?**: `number`

Defined in: [src/resources/qemu/types.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L19)

Minimum balloon target in MiB; zero disables ballooning.

---

### bios?

> `optional` **bios?**: `"seabios"` \| `"ovmf"`

Defined in: [src/resources/qemu/types.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L23)

Firmware implementation.

---

### boot?

> `optional` **boot?**: `string`

Defined in: [src/resources/qemu/types.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L27)

Native boot property string, e.g. order=scsi0;net0.

---

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/qemu/types.ts:11](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L11)

Cores per socket, at least one.

---

### cpu?

> `optional` **cpu?**: `string`

Defined in: [src/resources/qemu/types.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L15)

Native CPU model/property string, such as host.

---

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/qemu/types.ts:9](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L9)

Human-readable notes; may contain sensitive application data.

---

### machine?

> `optional` **machine?**: `string`

Defined in: [src/resources/qemu/types.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L25)

Native machine model/property string; compatibility is node-dependent.

---

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/qemu/types.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L17)

RAM in MiB.

---

### name?

> `optional` **name?**: `string`

Defined in: [src/resources/qemu/types.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L7)

DNS-style guest name.

---

### native?

> `optional` **native?**: `Readonly`\<`Record`\<`string`, `string` \| `number` \| `boolean` \| readonly `string`[]\>\>

Defined in: [src/resources/qemu/types.ts:55](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L55)

Explicit native scalar escape hatch; collisions with typed fields are rejected.

---

### numa?

> `optional` **numa?**: `boolean`

Defined in: [src/resources/qemu/types.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L21)

Enables NUMA emulation.

---

### onboot?

> `optional` **onboot?**: `boolean`

Defined in: [src/resources/qemu/types.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L35)

Start at node boot.

---

### scsihw?

> `optional` **scsihw?**: `"lsi"` \| `"lsi53c810"` \| `"virtio-scsi-pci"` \| `"virtio-scsi-single"` \| `"megasas"` \| `"pvscsi"`

Defined in: [src/resources/qemu/types.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L37)

SCSI controller model.

---

### sockets?

> `optional` **sockets?**: `number`

Defined in: [src/resources/qemu/types.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L13)

CPU sockets, at least one.

---

### startup?

> `optional` **startup?**: `string`

Defined in: [src/resources/qemu/types.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L33)

Native startup order/up/down property string.

---

### tags?

> `optional` **tags?**: `string`

Defined in: [src/resources/qemu/types.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L31)

Semicolon-separated tags.
