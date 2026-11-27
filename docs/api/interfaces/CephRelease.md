# Interface: CephRelease

Defined in: [src/resources/ceph/types.ts:78](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L78)

Native release availability on the requesting node; discovery does not install packages.

## Properties

### available

> **available**: `boolean`

Defined in: [src/resources/ceph/types.ts:81](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L81)

Whether packages are installable on this node/platform.

---

### isDefault

> **isDefault**: `boolean`

Defined in: [src/resources/ceph/types.ts:82](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L82)

Native default release selection.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/types.ts:84](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L84)

Complete native release metadata.

---

### release

> **release**: `string`

Defined in: [src/resources/ceph/types.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L79)

Native release code name.

---

### unsupported

> **unsupported**: `boolean`

Defined in: [src/resources/ceph/types.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L83)

Native production support flag.

---

### version

> **version**: `string`

Defined in: [src/resources/ceph/types.ts:80](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L80)

Native major release version.
