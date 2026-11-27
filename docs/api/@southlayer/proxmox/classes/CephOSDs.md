# Class: CephOSDs

Defined in: [src/resources/ceph/osds.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osds.ts#L28)

Native OSD discovery/creation; no independent disk manager or implicit device formatting.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/osds.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osds.ts#L52)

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

***

### get()

> **get**(`id`): [`CephOSD`](CephOSD.md)

Defined in: [src/resources/ceph/osds.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osds.ts#L45)

Creates an inert numeric OSD handle; construction does not check existence or device ownership.

#### Parameters

##### id

`number`

#### Returns

[`CephOSD`](CephOSD.md)

***

### list()

> **list**(`options?`): `Promise`\<readonly [`CephOSDInfo`](../interfaces/CephOSDInfo.md)[]\>

Defined in: [src/resources/ceph/osds.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osds.ts#L41)

Explicitly lists typed OSD leaves from one native tree request; no cached or inferred free capacity.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<readonly [`CephOSDInfo`](../interfaces/CephOSDInfo.md)[]\>

***

### tree()

> **tree**(`options?`): `Promise`\<[`CephOSDTree`](../interfaces/CephOSDTree.md)\>

Defined in: [src/resources/ceph/osds.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/osds.ts#L34)

Reads native CRUSH tree and typed OSD leaves with bounded traversal; no resource handle per entry.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephOSDTree`](../interfaces/CephOSDTree.md)\>
