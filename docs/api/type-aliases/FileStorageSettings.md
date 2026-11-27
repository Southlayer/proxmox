# Type Alias: FileStorageSettings

> **FileStorageSettings** = \{ `path`: `string`; `shared?`: `boolean`; `type`: `"dir"`; \} \| \{ `export`: `string`; `options?`: `string`; `path?`: `string`; `server`: `string`; `type`: `"nfs"`; \} \| \{ `domain?`: `string`; `password?`: `string`; `path?`: `string`; `server`: `string`; `share`: `string`; `smbversion?`: `string`; `type`: `"cifs"`; `username?`: `string`; \} \| \{ `fs-name?`: `string`; `fuse?`: `boolean`; `keyring?`: `string`; `monhost?`: `string`; `path?`: `string`; `type`: `"cephfs"`; `username?`: `string`; \}

Defined in: [src/resources/storage/types.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L22)

File-backed storage configuration. Native operations may create directories and mount storage.

## Union Members

### Type Literal

\{ `path`: `string`; `shared?`: `boolean`; `type`: `"dir"`; \}

#### path

> **path**: `string`

Trusted absolute host directory.

#### shared?

> `optional` **shared?**: `boolean`

Administratively declared shared storage, not replication.

#### type

> **type**: `"dir"`

Directory backend.

---

### Type Literal

\{ `export`: `string`; `options?`: `string`; `path?`: `string`; `server`: `string`; `type`: `"nfs"`; \}

#### export

> **export**: `string`

Exported path.

#### options?

> `optional` **options?**: `string`

Native mount options.

#### path?

> `optional` **path?**: `string`

Optional local mount path.

#### server

> **server**: `string`

Trusted NFS server.

#### type

> **type**: `"nfs"`

NFS backend.

---

### Type Literal

\{ `domain?`: `string`; `password?`: `string`; `path?`: `string`; `server`: `string`; `share`: `string`; `smbversion?`: `string`; `type`: `"cifs"`; `username?`: `string`; \}

#### domain?

> `optional` **domain?**: `string`

Authentication domain.

#### password?

> `optional` **password?**: `string`

Sensitive password.

#### path?

> `optional` **path?**: `string`

Optional local mount path.

#### server

> **server**: `string`

Trusted SMB server.

#### share

> **share**: `string`

Share name.

#### smbversion?

> `optional` **smbversion?**: `string`

Native SMB version.

#### type

> **type**: `"cifs"`

SMB/CIFS backend.

#### username?

> `optional` **username?**: `string`

Authentication user.

---

### Type Literal

\{ `fs-name?`: `string`; `fuse?`: `boolean`; `keyring?`: `string`; `monhost?`: `string`; `path?`: `string`; `type`: `"cephfs"`; `username?`: `string`; \}

#### fs-name?

> `optional` **fs-name?**: `string`

Filesystem name.

#### fuse?

> `optional` **fuse?**: `boolean`

Native FUSE mount selection.

#### keyring?

> `optional` **keyring?**: `string`

Sensitive keyring content.

#### monhost?

> `optional` **monhost?**: `string`

Native monitor list.

#### path?

> `optional` **path?**: `string`

Optional local mount path.

#### type

> **type**: `"cephfs"`

CephFS backend.

#### username?

> `optional` **username?**: `string`

Ceph identity.
