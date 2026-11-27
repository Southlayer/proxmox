# Class: CephOSD

Defined in: [src/resources/ceph/osds.ts:65](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L65)

One numeric OSD; destructive removal is separate from native in/out and daemon lifecycle.

## Constructors

### Constructor

> **new CephOSD**(`scope`, `id`): `CephOSD`

Defined in: [src/resources/ceph/osds.ts:67](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L67)

Retains and validates numeric identity without network or remote device I/O.

#### Parameters

##### scope

`CephScope`

##### id

`number`

Native numeric OSD identity.

#### Returns

`CephOSD`

## Properties

### id

> `readonly` **id**: `number`

Defined in: [src/resources/ceph/osds.ts:69](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L69)

Native numeric OSD identity.

## Methods

### delete()

> **delete**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/osds.ts:182](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L182)

Irreversibly destroys this explicit OSD. Native in/up/ownership checks remain authoritative.
destroy:true is mandatory; underlying LV/device wiping additionally requires cleanup:true.
Native safe-to-destroy evidence must be reviewed separately; marked-out alone is insufficient.

#### Parameters

##### options

[`CephOSDDeleteOptions`](../interfaces/CephOSDDeleteOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### lvInfo()

> **lvInfo**(`type?`, `options?`): `Promise`\<[`CephOSDLVInfo`](../interfaces/CephOSDLVInfo.md)\>

Defined in: [src/resources/ceph/osds.ts:94](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L94)

Reads native block/db/wal LVM details; absent devices and pre-LVM OSDs can fail natively.

#### Parameters

##### type?

`"block"` \| `"db"` \| `"wal"` = `"block"`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephOSDLVInfo`](../interfaces/CephOSDLVInfo.md)\>

***

### markIn()

> **markIn**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/ceph/osds.ts:125](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L125)

Explicitly marks this OSD in; native placement/recovery can follow. Returns a synchronous acknowledgement.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### markOut()

> **markOut**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/ceph/osds.ts:136](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L136)

Explicitly marks this OSD out; does not stop, destroy or certify it is safe to remove.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### metadata()

> **metadata**(`options?`): `Promise`\<[`CephOSDMetadata`](../interfaces/CephOSDMetadata.md)\>

Defined in: [src/resources/ceph/osds.ts:80](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L80)

Reads native remote daemon/device metadata; does not open paths or expose keyrings through automatic logs.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephOSDMetadata`](../interfaces/CephOSDMetadata.md)\>

***

### restart()

> **restart**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/osds.ts:155](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L155)

Explicit OSD daemon restart; no noout/recovery flag is silently changed.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### safeToDestroy()

> **safeToDestroy**(`options?`): `Promise`\<[`CephSafety`](../interfaces/CephSafety.md)\>

Defined in: [src/resources/ceph/osds.ts:121](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L121)

Retrieves explicit native safe-to-destroy evidence; a race or later state change can invalidate it.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephSafety`](../interfaces/CephSafety.md)\>

***

### scrub()

> **scrub**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/ceph/osds.ts:164](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L164)

Explicitly requests native scrub/deep scrub, returning synchronous acceptance rather than a fabricated task.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`void`\>

***

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/osds.ts:147](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L147)

Explicit OSD daemon start, without changing cluster flags or selecting another daemon.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### status()

> **status**(`options?`): `Promise`\<[`CephOSDInfo`](../interfaces/CephOSDInfo.md) \| `undefined`\>

Defined in: [src/resources/ceph/osds.ts:74](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L74)

Reads current OSD state/capacity/latency from the native tree, or undefined when absent.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephOSDInfo`](../interfaces/CephOSDInfo.md) \| `undefined`\>

***

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/osds.ts:151](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osds.ts#L151)

Explicit OSD daemon stop; does not mark out, destroy or guarantee data safety.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
