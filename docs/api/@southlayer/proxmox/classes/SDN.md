# Class: SDN

Defined in: [src/resources/sdn/sdn.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L34)

Lazy cluster SDN configuration resources; every apply and rollback is explicit.

## Accessors

### controllers

#### Get Signature

> **get** **controllers**(): [`SDNControllers`](SDNControllers.md)

Defined in: [src/resources/sdn/sdn.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L79)

Cluster BGP/EVPN controller configuration.

##### Returns

[`SDNControllers`](SDNControllers.md)

***

### fabrics

#### Get Signature

> **get** **fabrics**(): [`SDNFabrics`](SDNFabrics.md)

Defined in: [src/resources/sdn/sdn.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L36)

Verified native Fabric configuration; never applies networking implicitly.

##### Returns

[`SDNFabrics`](SDNFabrics.md)

***

### ipams

#### Get Signature

> **get** **ipams**(): [`SDNIPAMs`](SDNIPAMs.md)

Defined in: [src/resources/sdn/sdn.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L87)

Native backend configuration and built-in allocation discovery.

##### Returns

[`SDNIPAMs`](SDNIPAMs.md)

***

### vnets

#### Get Signature

> **get** **vnets**(): [`SDNVNets`](SDNVNets.md)

Defined in: [src/resources/sdn/sdn.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L83)

Cluster VNets, never modeled as belonging to one compute node.

##### Returns

[`SDNVNets`](SDNVNets.md)

***

### zones

#### Get Signature

> **get** **zones**(): [`SDNZones`](SDNZones.md)

Defined in: [src/resources/sdn/sdn.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L75)

Cluster zone configuration, without implicit discovery.

##### Returns

[`SDNZones`](SDNZones.md)

## Methods

### acquireLock()

> **acquireLock**(`options?`): `Promise`\<[`SDNLock`](SDNLock.md)\>

Defined in: [src/resources/sdn/sdn.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L48)

Explicitly acquires the native persisted global SDN lock; no automatic expiry/ownership is fabricated.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`SDNLock`](SDNLock.md)\>

***

### apply()

> **apply**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/sdn/sdn.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L113)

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

Defined in: [src/resources/sdn/sdn.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L60)

Explicit administrative recovery: releases a native lock without its token; never automatic.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### fromLockToken()

> **fromLockToken**(`token`): [`SDNLock`](SDNLock.md)

Defined in: [src/resources/sdn/sdn.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L56)

Restores a known lock token without acquiring it or checking ownership.

#### Parameters

##### token

`string`

#### Returns

[`SDNLock`](SDNLock.md)

***

### pending()

> **pending**(`options?`): `Promise`\<[`SDNPending`](../interfaces/SDNPending.md)\>

Defined in: [src/resources/sdn/sdn.ts:98](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L98)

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

Defined in: [src/resources/sdn/sdn.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L124)

Explicitly discards shared pending configuration via the verified native rollback endpoint.

#### Parameters

##### options?

[`SDNApplyOptions`](../interfaces/SDNApplyOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### status()

> **status**(`node`, `options?`): `Promise`\<`Readonly`\<`Record`\<`string`, `unknown`\>\>[]\>

Defined in: [src/resources/sdn/sdn.ts:135](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L135)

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

Defined in: [src/resources/sdn/sdn.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L41)

Explicitly observes parent attempts and current node state; never certifies unpublished worker outcomes.

#### Parameters

##### reference

`string` \| [`ProxmoxTask`](ProxmoxTask.md)

##### options?

[`SDNApplyVerificationOptions`](../interfaces/SDNApplyVerificationOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNApplyEvidence`](../interfaces/SDNApplyEvidence.md)\>
