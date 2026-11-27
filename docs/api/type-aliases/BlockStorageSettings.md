# Type Alias: BlockStorageSettings

> **BlockStorageSettings** = \{ `base?`: `string`; `shared?`: `boolean`; `type`: `"lvm"`; `vgname`: `string`; \} \| \{ `thinpool`: `string`; `type`: `"lvmthin"`; `vgname`: `string`; \} \| \{ `blocksize?`: `string`; `pool`: `string`; `sparse?`: `boolean`; `type`: `"zfspool"`; \} \| \{ `data-pool?`: `string`; `keyring?`: `string`; `krbd?`: `boolean`; `monhost?`: `string`; `namespace?`: `string`; `pool?`: `string`; `type`: `"rbd"`; `username?`: `string`; \} \| \{ `portal`: `string`; `target`: `string`; `type`: `"iscsi"`; \}

Defined in: [src/resources/storage/types.ts:55](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L55)

Block storage configuration. Creation never makes SDK-owned formatting or SSH calls.

## Union Members

### Type Literal

\{ `base?`: `string`; `shared?`: `boolean`; `type`: `"lvm"`; `vgname`: `string`; \}

#### base?

> `optional` **base?**: `string`

Optional native base volume.

#### shared?

> `optional` **shared?**: `boolean`

Native shared declaration.

#### type

> **type**: `"lvm"`

Existing LVM volume group.

#### vgname

> **vgname**: `string`

Volume group name.

---

### Type Literal

\{ `thinpool`: `string`; `type`: `"lvmthin"`; `vgname`: `string`; \}

#### thinpool

> **thinpool**: `string`

Thin pool name.

#### type

> **type**: `"lvmthin"`

Existing LVM thin pool.

#### vgname

> **vgname**: `string`

Volume group name.

---

### Type Literal

\{ `blocksize?`: `string`; `pool`: `string`; `sparse?`: `boolean`; `type`: `"zfspool"`; \}

#### blocksize?

> `optional` **blocksize?**: `string`

Native block size.

#### pool

> **pool**: `string`

Pool or dataset name.

#### sparse?

> `optional` **sparse?**: `boolean`

Permit sparse allocation.

#### type

> **type**: `"zfspool"`

Existing ZFS pool.

---

### Type Literal

\{ `data-pool?`: `string`; `keyring?`: `string`; `krbd?`: `boolean`; `monhost?`: `string`; `namespace?`: `string`; `pool?`: `string`; `type`: `"rbd"`; `username?`: `string`; \}

#### data-pool?

> `optional` **data-pool?**: `string`

Erasure-coded data pool.

#### keyring?

> `optional` **keyring?**: `string`

Sensitive keyring content.

#### krbd?

> `optional` **krbd?**: `boolean`

Kernel RBD selection.

#### monhost?

> `optional` **monhost?**: `string`

Monitor list for external clusters.

#### namespace?

> `optional` **namespace?**: `string`

RBD namespace.

#### pool?

> `optional` **pool?**: `string`

Pool name; native default applies when omitted.

#### type

> **type**: `"rbd"`

Ceph RBD backend.

#### username?

> `optional` **username?**: `string`

Ceph identity.

---

### Type Literal

\{ `portal`: `string`; `target`: `string`; `type`: `"iscsi"`; \}

#### portal

> **portal**: `string`

Trusted portal.

#### target

> **target**: `string`

Target IQN.

#### type

> **type**: `"iscsi"`

Native iSCSI backend.
