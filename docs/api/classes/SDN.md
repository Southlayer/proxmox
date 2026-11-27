# Class: SDN

Defined in: [src/resources/sdn/sdn.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L33)

Lazy cluster SDN configuration resources; every apply and rollback is explicit.

## Constructors

### Constructor

> **new SDN**(`scope`): `SDN`

Defined in: [src/resources/sdn/sdn.ts:85](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L85)

Retains existing client access without timers, discovery or extra transport.

#### Parameters

##### scope

`NetworkScope`

#### Returns

`SDN`

## Accessors

### controllers

#### Get Signature

> **get** **controllers**(): [`SDNControllers`](SDNControllers.md)

Defined in: [src/resources/sdn/sdn.ts:73](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L73)

Cluster BGP/EVPN controller configuration.

##### Returns

[`SDNControllers`](SDNControllers.md)

***

### ipams

#### Get Signature

> **get** **ipams**(): [`SDNIPAMs`](SDNIPAMs.md)

Defined in: [src/resources/sdn/sdn.ts:81](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L81)

Native backend configuration and built-in allocation discovery.

##### Returns

[`SDNIPAMs`](SDNIPAMs.md)

***

### vnets

#### Get Signature

> **get** **vnets**(): [`SDNVNets`](SDNVNets.md)

Defined in: [src/resources/sdn/sdn.ts:77](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L77)

Cluster VNets, never modeled as belonging to one compute node.

##### Returns

[`SDNVNets`](SDNVNets.md)

***

### zones

#### Get Signature

> **get** **zones**(): [`SDNZones`](SDNZones.md)

Defined in: [src/resources/sdn/sdn.ts:69](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L69)

Cluster zone configuration, without implicit discovery.

##### Returns

[`SDNZones`](SDNZones.md)

## Methods

### acquireLock()

> **acquireLock**(`options?`): `Promise`\<[`SDNLock`](SDNLock.md)\>

Defined in: [src/resources/sdn/sdn.ts:42](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L42)

Explicitly acquires the native persisted global SDN lock; no automatic expiry/ownership is fabricated.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`SDNLock`](SDNLock.md)\>

***

### apply()

> **apply**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/sdn/sdn.ts:105](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L105)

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

Defined in: [src/resources/sdn/sdn.ts:54](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L54)

Explicit administrative recovery: releases a native lock without its token; never automatic.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### fromLockToken()

> **fromLockToken**(`token`): [`SDNLock`](SDNLock.md)

Defined in: [src/resources/sdn/sdn.ts:50](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L50)

Restores a known lock token without acquiring it or checking ownership.

#### Parameters

##### token

`string`

#### Returns

[`SDNLock`](SDNLock.md)

***

### pending()

> **pending**(`options?`): `Promise`\<[`SDNPending`](../interfaces/SDNPending.md)\>

Defined in: [src/resources/sdn/sdn.ts:90](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L90)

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

Defined in: [src/resources/sdn/sdn.ts:116](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L116)

Explicitly discards shared pending configuration via the verified native rollback endpoint.

#### Parameters

##### options?

[`SDNApplyOptions`](../interfaces/SDNApplyOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### status()

> **status**(`node`, `options?`): `Promise`\<`Readonly`\<`Record`\<`string`, `unknown`\>\>[]\>

Defined in: [src/resources/sdn/sdn.ts:127](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L127)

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

Defined in: [src/resources/sdn/sdn.ts:35](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L35)

Explicitly observes parent attempts and current node state; never certifies unpublished worker outcomes.

#### Parameters

##### reference

`string` \| [`ProxmoxTask`](ProxmoxTask.md)

##### options?

[`SDNApplyVerificationOptions`](../interfaces/SDNApplyVerificationOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNApplyEvidence`](../interfaces/SDNApplyEvidence.md)\>
