# Class: SDN

Defined in: [src/resources/sdn/sdn.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L35)

Lazy cluster SDN configuration resources; every apply and rollback is explicit.

## Accessors

### controllers

#### Get Signature

> **get** **controllers**(): [`SDNControllers`](SDNControllers.md)

Defined in: [src/resources/sdn/sdn.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L89)

Cluster BGP/EVPN controller configuration.

##### Returns

[`SDNControllers`](SDNControllers.md)

***

### fabrics

#### Get Signature

> **get** **fabrics**(): [`SDNFabrics`](SDNFabrics.md)

Defined in: [src/resources/sdn/sdn.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L46)

Verified native Fabric configuration; never applies networking implicitly.

##### Returns

[`SDNFabrics`](SDNFabrics.md)

***

### ipams

#### Get Signature

> **get** **ipams**(): [`SDNIPAMs`](SDNIPAMs.md)

Defined in: [src/resources/sdn/sdn.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L97)

Native backend configuration and built-in allocation discovery.

##### Returns

[`SDNIPAMs`](SDNIPAMs.md)

***

### prefixLists

#### Get Signature

> **get** **prefixLists**(): [`SDNRouting`](SDNRouting.md)

Defined in: [src/resources/sdn/sdn.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L37)

Native pending prefix-list policies.

##### Returns

[`SDNRouting`](SDNRouting.md)

***

### routeMaps

#### Get Signature

> **get** **routeMaps**(): [`SDNRouting`](SDNRouting.md)

Defined in: [src/resources/sdn/sdn.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L41)

Native pending ordered route maps.

##### Returns

[`SDNRouting`](SDNRouting.md)

***

### vnets

#### Get Signature

> **get** **vnets**(): [`SDNVNets`](SDNVNets.md)

Defined in: [src/resources/sdn/sdn.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L93)

Cluster VNets, never modeled as belonging to one compute node.

##### Returns

[`SDNVNets`](SDNVNets.md)

***

### zones

#### Get Signature

> **get** **zones**(): [`SDNZones`](SDNZones.md)

Defined in: [src/resources/sdn/sdn.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L85)

Cluster zone configuration, without implicit discovery.

##### Returns

[`SDNZones`](SDNZones.md)

## Methods

### acquireLock()

> **acquireLock**(`options?`): `Promise`\<[`SDNLock`](SDNLock.md)\>

Defined in: [src/resources/sdn/sdn.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L58)

Explicitly acquires the native persisted global SDN lock; no automatic expiry/ownership is fabricated.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`SDNLock`](SDNLock.md)\>

***

### apply()

> **apply**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/sdn/sdn.ts:123](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L123)

Explicitly applies shared cluster SDN configuration, possibly including others' pending changes.

#### Parameters

##### options?

[`SDNApplyOptions`](../interfaces/SDNApplyOptions.md) = `{}`

Local cancellation only; caller must coordinate concurrent writers externally.

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Existing task handle. Native parent success does not certify every node's reload.

#### Throws

Unknown submitted outcomes require reconciliation, never automatic retry.

***

### forceReleaseLock()

> **forceReleaseLock**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/sdn.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L70)

Explicit administrative recovery: releases a native lock without its token; never automatic.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### fromLockToken()

> **fromLockToken**(`token`): [`SDNLock`](SDNLock.md)

Defined in: [src/resources/sdn/sdn.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L66)

Restores a known lock token without acquiring it or checking ownership.

#### Parameters

##### token

`string`

#### Returns

[`SDNLock`](SDNLock.md)

***

### pending()

> **pending**(`options?`): `Promise`\<[`SDNPending`](../interfaces/SDNPending.md)\>

Defined in: [src/resources/sdn/sdn.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L108)

Reads pending zone, VNet and controller views sequentially; subnet views remain VNet-scoped.
This is not atomic and does not include unrelated fabric/route-map families.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNPending`](../interfaces/SDNPending.md)\>

***

### revertPending()

> **revertPending**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/sdn.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L134)

Explicitly discards shared pending configuration via the verified native rollback endpoint.

#### Parameters

##### options?

[`SDNApplyOptions`](../interfaces/SDNApplyOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### status()

> **status**(`node`, `options?`): `Promise`\<`Readonly`\<`Record`\<`string`, `unknown`\>\>[]\>

Defined in: [src/resources/sdn/sdn.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L145)

Reads node SDN zone status on demand; no invented routing/BGP operational endpoint.

#### Parameters

##### node

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Readonly`\<`Record`\<`string`, `unknown`\>\>[]\>

***

### verifyApply()

> **verifyApply**(`reference`, `options?`): `Promise`\<[`SDNApplyEvidence`](../interfaces/SDNApplyEvidence.md)\>

Defined in: [src/resources/sdn/sdn.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L51)

Explicitly observes parent attempts and current node state; never certifies unpublished worker outcomes.

#### Parameters

##### reference

`string` \| [`ProxmoxTask`](ProxmoxTask.md)

##### options?

[`SDNApplyVerificationOptions`](../interfaces/SDNApplyVerificationOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNApplyEvidence`](../interfaces/SDNApplyEvidence.md)\>
