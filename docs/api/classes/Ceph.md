# Class: Ceph

Defined in: [src/resources/ceph/ceph.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L27)

Native node-scoped administration of a distributed Ceph cluster. No CLI, SSH or protocol engine.

## Constructors

### Constructor

> **new Ceph**(`scope`): `Ceph`

Defined in: [src/resources/ceph/ceph.ts:57](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L57)

Retains the requesting node and existing client dependencies without probing Ceph.

#### Parameters

##### scope

`CephScope`

#### Returns

`Ceph`

## Accessors

### flags

#### Get Signature

> **get** **flags**(): [`CephFlags`](CephFlags.md)

Defined in: [src/resources/ceph/ceph.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L30)

Lazy cluster-wide flags; no recovery/scrub suppression or automatic restoration occurs.

##### Returns

[`CephFlags`](CephFlags.md)

---

### managers

#### Get Signature

> **get** **managers**(): [`CephDaemons`](CephDaemons.md)\<`"mgr"`\>

Defined in: [src/resources/ceph/ceph.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L48)

Lazy manager management; never automatically removes the active manager.

##### Returns

[`CephDaemons`](CephDaemons.md)\<`"mgr"`\>

---

### metadataServers

#### Get Signature

> **get** **metadataServers**(): [`CephDaemons`](CephDaemons.md)\<`"mds"`\>

Defined in: [src/resources/ceph/ceph.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L52)

Lazy CephFS metadata daemon management; no filesystem or pool creation is implicit.

##### Returns

[`CephDaemons`](CephDaemons.md)\<`"mds"`\>

---

### monitors

#### Get Signature

> **get** **monitors**(): [`CephDaemons`](CephDaemons.md)\<`"mon"`\>

Defined in: [src/resources/ceph/ceph.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L44)

Lazy native monitor management; no quorum changes occur on access.

##### Returns

[`CephDaemons`](CephDaemons.md)\<`"mon"`\>

---

### osds

#### Get Signature

> **get** **osds**(): [`CephOSDs`](CephOSDs.md)

Defined in: [src/resources/ceph/ceph.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L36)

Lazy OSD/CRUSH topology and explicit device operations; no disks are probed or initialized on access.

##### Returns

[`CephOSDs`](CephOSDs.md)

## Methods

### crush()

> **crush**(`options?`): `Promise`\<`string`\>

Defined in: [src/resources/ceph/ceph.ts:138](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L138)

Reads native CRUSH map text; no speculative structured parser, mutation or CLI fallback is introduced.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`string`\>

---

### initialize()

> **initialize**(`config?`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/ceph/ceph.ts:92](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L92)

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

---

### metrics()

> **metrics**(`options?`): `Promise`\<[`CephMetrics`](../interfaces/CephMetrics.md) \| `undefined`\>

Defined in: [src/resources/ceph/ceph.ts:71](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L71)

Explicitly takes one native metric observation through status; no history, timers or derived rates.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephMetrics`](../interfaces/CephMetrics.md) \| `undefined`\>

---

### placementGroups()

> **placementGroups**(`options?`): `Promise`\<[`CephPlacementGroups`](../interfaces/CephPlacementGroups.md) \| `undefined`\>

Defined in: [src/resources/ceph/ceph.ts:75](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L75)

Reads native PG counts/states from status, without inventing a complete PG administration endpoint.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephPlacementGroups`](../interfaces/CephPlacementGroups.md) \| `undefined`\>

---

### releases()

> **releases**(`options?`): `Promise`\<[`CephRelease`](../interfaces/CephRelease.md)[]\>

Defined in: [src/resources/ceph/ceph.ts:81](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L81)

Lists known release/installability evidence only. No packages are installed by this method.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephRelease`](../interfaces/CephRelease.md)[]\>

---

### rules()

> **rules**(`options?`): `Promise`\<`string`[]\>

Defined in: [src/resources/ceph/ceph.ts:150](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L150)

Lists native CRUSH rule names; detailed CRUSH administration is not fabricated.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`string`[]\>

---

### safety()

> **safety**(`service`, `id`, `action`, `options?`): `Promise`\<[`CephSafety`](../interfaces/CephSafety.md)\>

Defined in: [src/resources/ceph/ceph.ts:158](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L158)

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

---

### status()

> **status**(`options?`): `Promise`\<[`CephStatus`](../interfaces/CephStatus.md)\>

Defined in: [src/resources/ceph/ceph.ts:63](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/ceph.ts#L63)

Reads distributed Ceph status; missing health is unknown, never HEALTH_OK.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephStatus`](../interfaces/CephStatus.md)\>

#### Throws

Uninitialized/uninstalled Ceph may produce a generic native error; no text guessing.
