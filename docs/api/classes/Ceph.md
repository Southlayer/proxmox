# Class: Ceph

Defined in: [src/resources/ceph/ceph.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L29)

Native node-scoped administration of a distributed Ceph cluster. No CLI, SSH or protocol engine.

## Constructors

### Constructor

> **new Ceph**(`scope`): `Ceph`

Defined in: [src/resources/ceph/ceph.ts:71](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L71)

Retains the requesting node and existing client dependencies without probing Ceph.

#### Parameters

##### scope

`CephScope`

#### Returns

`Ceph`

## Accessors

### filesystems

#### Get Signature

> **get** **filesystems**(): [`CephFilesystems`](CephFilesystems.md)

Defined in: [src/resources/ceph/ceph.ts:32](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L32)

Lazy native CephFS/pool associations and explicit lifecycle; no mounts or pool changes occur on access.

##### Returns

[`CephFilesystems`](CephFilesystems.md)

***

### flags

#### Get Signature

> **get** **flags**(): [`CephFlags`](CephFlags.md)

Defined in: [src/resources/ceph/ceph.ts:44](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L44)

Lazy cluster-wide flags; no recovery/scrub suppression or automatic restoration occurs.

##### Returns

[`CephFlags`](CephFlags.md)

***

### managers

#### Get Signature

> **get** **managers**(): [`CephDaemons`](CephDaemons.md)\<`"mgr"`\>

Defined in: [src/resources/ceph/ceph.ts:62](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L62)

Lazy manager management; never automatically removes the active manager.

##### Returns

[`CephDaemons`](CephDaemons.md)\<`"mgr"`\>

***

### metadataServers

#### Get Signature

> **get** **metadataServers**(): [`CephDaemons`](CephDaemons.md)\<`"mds"`\>

Defined in: [src/resources/ceph/ceph.ts:66](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L66)

Lazy CephFS metadata daemon management; no filesystem or pool creation is implicit.

##### Returns

[`CephDaemons`](CephDaemons.md)\<`"mds"`\>

***

### monitors

#### Get Signature

> **get** **monitors**(): [`CephDaemons`](CephDaemons.md)\<`"mon"`\>

Defined in: [src/resources/ceph/ceph.ts:58](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L58)

Lazy native monitor management; no quorum changes occur on access.

##### Returns

[`CephDaemons`](CephDaemons.md)\<`"mon"`\>

***

### osds

#### Get Signature

> **get** **osds**(): [`CephOSDs`](CephOSDs.md)

Defined in: [src/resources/ceph/ceph.ts:50](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L50)

Lazy OSD/CRUSH topology and explicit device operations; no disks are probed or initialized on access.

##### Returns

[`CephOSDs`](CephOSDs.md)

***

### pools

#### Get Signature

> **get** **pools**(): [`CephPools`](CephPools.md)

Defined in: [src/resources/ceph/ceph.ts:38](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L38)

Lazy native pool management, separate from Proxmox storage registration.

##### Returns

[`CephPools`](CephPools.md)

## Methods

### crush()

> **crush**(`options?`): `Promise`\<`string`\>

Defined in: [src/resources/ceph/ceph.ts:152](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L152)

Reads native CRUSH map text; no speculative structured parser, mutation or CLI fallback is introduced.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`string`\>

***

### initialize()

> **initialize**(`config?`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/ceph/ceph.ts:106](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L106)

Explicitly creates native initial configuration/symlinks; requires preinstalled compatible Ceph and Sys.Modify.
Native existing-global behavior preserves FSID/auth/defaults and can ignore supplied options.

#### Parameters

##### config?

[`CephInitialization`](../interfaces/CephInitialization.md) = `{}`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

Only acknowledgement, not initialized quorum, installed daemons or cluster health.

***

### metrics()

> **metrics**(`options?`): `Promise`\<[`CephMetrics`](../interfaces/CephMetrics.md) \| `undefined`\>

Defined in: [src/resources/ceph/ceph.ts:85](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L85)

Explicitly takes one native metric observation through status; no history, timers or derived rates.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephMetrics`](../interfaces/CephMetrics.md) \| `undefined`\>

***

### placementGroups()

> **placementGroups**(`options?`): `Promise`\<[`CephPlacementGroups`](../interfaces/CephPlacementGroups.md) \| `undefined`\>

Defined in: [src/resources/ceph/ceph.ts:89](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L89)

Reads native PG counts/states from status, without inventing a complete PG administration endpoint.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephPlacementGroups`](../interfaces/CephPlacementGroups.md) \| `undefined`\>

***

### releases()

> **releases**(`options?`): `Promise`\<[`CephRelease`](../interfaces/CephRelease.md)[]\>

Defined in: [src/resources/ceph/ceph.ts:95](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L95)

Lists known release/installability evidence only. No packages are installed by this method.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephRelease`](../interfaces/CephRelease.md)[]\>

***

### rules()

> **rules**(`options?`): `Promise`\<`string`[]\>

Defined in: [src/resources/ceph/ceph.ts:164](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L164)

Lists native CRUSH rule names; detailed CRUSH administration is not fabricated.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`string`[]\>

***

### safety()

> **safety**(`service`, `id`, `action`, `options?`): `Promise`\<[`CephSafety`](../interfaces/CephSafety.md)\>

Defined in: [src/resources/ceph/ceph.ts:172](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L172)

Explicit native heuristic safety check. It is not a reservation or a substitute for operational review.

#### Parameters

##### service

`"osd"` \| `"mon"` \| `"mds"`

##### id

`string` \| `number`

##### action

`"stop"` \| `"destroy"`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephSafety`](../interfaces/CephSafety.md)\>

***

### status()

> **status**(`options?`): `Promise`\<[`CephStatus`](../interfaces/CephStatus.md)\>

Defined in: [src/resources/ceph/ceph.ts:77](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/ceph.ts#L77)

Reads distributed Ceph status; missing health is unknown, never HEALTH_OK.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephStatus`](../interfaces/CephStatus.md)\>

#### Throws

Uninitialized/uninstalled Ceph may produce a generic native error; no text guessing.
