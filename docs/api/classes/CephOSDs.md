# Class: CephOSDs

Defined in: [src/resources/ceph/osds.ts:28](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osds.ts#L28)

Native OSD discovery/creation; no independent disk manager or implicit device formatting.

## Constructors

### Constructor

> **new CephOSDs**(`scope`): `CephOSDs`

Defined in: [src/resources/ceph/osds.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osds.ts#L30)

Retains inert client/node dependencies.

#### Parameters

##### scope

`CephScope`

#### Returns

`CephOSDs`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/osds.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osds.ts#L50)

Destructively initializes explicitly selected remote BlueStore devices; destroy:true is mandatory.
Native permission policy for this endpoint is root@pam in the pinned schema, not an invented ACL bypass.

#### Parameters

##### config

[`CephOSDConfiguration`](../interfaces/CephOSDConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native creation task; accepted work is not proof of healthy data replication.

---

### get()

> **get**(`id`): [`CephOSD`](CephOSD.md)

Defined in: [src/resources/ceph/osds.ts:43](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osds.ts#L43)

Creates an inert numeric OSD handle; construction does not check existence or device ownership.

#### Parameters

##### id

`number`

#### Returns

[`CephOSD`](CephOSD.md)

---

### list()

> **list**(`options?`): `Promise`\<readonly [`CephOSDInfo`](../interfaces/CephOSDInfo.md)[]\>

Defined in: [src/resources/ceph/osds.ts:39](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osds.ts#L39)

Explicitly lists typed OSD leaves from one native tree request; no cached or inferred free capacity.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<readonly [`CephOSDInfo`](../interfaces/CephOSDInfo.md)[]\>

---

### tree()

> **tree**(`options?`): `Promise`\<[`CephOSDTree`](../interfaces/CephOSDTree.md)\>

Defined in: [src/resources/ceph/osds.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osds.ts#L32)

Reads native CRUSH tree and typed OSD leaves with bounded traversal; no resource handle per entry.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephOSDTree`](../interfaces/CephOSDTree.md)\>
