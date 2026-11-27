# Class: StorageContent

Defined in: [src/resources/storage/content.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L56)

Native node-local content, not an SDK filesystem or orphan cleanup service.

## Constructors

### Constructor

> **new StorageContent**(`scope`): `StorageContent`

Defined in: [src/resources/storage/content.ts:84](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L84)

Retains an inert node/storage scope.

#### Parameters

##### scope

`StorageScope`

#### Returns

`StorageContent`

## Methods

### allocate()

> **allocate**(`config`, `options?`): `Promise`\<`string`\>

Defined in: [src/resources/storage/content.ts:122](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L122)

Explicitly allocates an image and returns its native volume ID synchronously, never a fabricated task.
Size is integer KiB, M = MiB and G = GiB. No VM disk attachment occurs.

#### Parameters

##### config

[`VolumeAllocation`](../interfaces/VolumeAllocation.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`string`\>

---

### availableTemplates()

> **availableTemplates**(`options?`): `Promise`\<[`StorageTemplate`](../interfaces/StorageTemplate.md)[]\>

Defined in: [src/resources/storage/content.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L72)

Reads the node's available appliance catalogue; no remote download occurs.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`StorageTemplate`](../interfaces/StorageTemplate.md)[]\>

---

### download()

> **download**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/storage/content.ts:65](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L65)

Explicit node-side fetch from a trusted HTTP(S) URL; native access to the node network requires extra privileges.

#### Parameters

##### config

[`StorageDownload`](../interfaces/StorageDownload.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### downloadTemplate()

> **downloadTemplate**(`template`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/storage/content.ts:76](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L76)

Explicitly downloads a named native appliance template to this storage.

#### Parameters

##### template

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### get()

> **get**(`volumeId`): [`StorageVolume`](StorageVolume.md)

Defined in: [src/resources/storage/content.ts:113](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L113)

Creates an inert volume handle; the qualified ID must belong to this storage.

#### Parameters

##### volumeId

`string`

#### Returns

[`StorageVolume`](StorageVolume.md)

---

### list()

> **list**(`options?`): `Promise`\<[`StorageVolumeInfo`](../interfaces/StorageVolumeInfo.md)[]\>

Defined in: [src/resources/storage/content.ts:86](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L86)

Lists native content once; no fabricated pagination. Backup existence does not prove recoverability.

#### Parameters

##### options?

[`StorageContentOptions`](../interfaces/StorageContentOptions.md) = `{}`

#### Returns

`Promise`\<[`StorageVolumeInfo`](../interfaces/StorageVolumeInfo.md)[]\>

---

### upload()

> **upload**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/storage/content.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/content.ts#L58)

Explicitly streams a trusted local file, with bounded memory and total bytes; never accepts snippets.

#### Parameters

##### config

[`StorageUpload`](../interfaces/StorageUpload.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
