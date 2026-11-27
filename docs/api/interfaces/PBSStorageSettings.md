# Interface: PBSStorageSettings

Defined in: [src/resources/storage/types.ts:89](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L89)

PVE-managed PBS storage, not an independent PBS administration client.

## Properties

### datastore

> **datastore**: `string`

Defined in: [src/resources/storage/types.ts:92](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L92)

Existing PBS datastore.

---

### encryption-key?

> `optional` **encryption-key?**: `string`

Defined in: [src/resources/storage/types.ts:97](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L97)

Sensitive encryption key or native autogen directive.

---

### fingerprint?

> `optional` **fingerprint?**: `string`

Defined in: [src/resources/storage/types.ts:96](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L96)

Trusted SHA-256 certificate fingerprint.

---

### master-pubkey?

> `optional` **master-pubkey?**: `string`

Defined in: [src/resources/storage/types.ts:98](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L98)

Optional master public key.

---

### namespace?

> `optional` **namespace?**: `string`

Defined in: [src/resources/storage/types.ts:93](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L93)

Optional PBS namespace.

---

### password?

> `optional` **password?**: `string`

Defined in: [src/resources/storage/types.ts:95](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L95)

Sensitive password or API token secret.

---

### port?

> `optional` **port?**: `number`

Defined in: [src/resources/storage/types.ts:99](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L99)

PBS HTTPS port.

---

### server

> **server**: `string`

Defined in: [src/resources/storage/types.ts:91](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L91)

Trusted PBS host.

---

### type

> **type**: `"pbs"`

Defined in: [src/resources/storage/types.ts:90](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L90)

Native PBS backend.

---

### username?

> `optional` **username?**: `string`

Defined in: [src/resources/storage/types.ts:94](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L94)

Authentication user or token identity.
