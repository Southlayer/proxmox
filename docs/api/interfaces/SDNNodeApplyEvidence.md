# Interface: SDNNodeApplyEvidence

Defined in: [src/resources/sdn/apply-evidence.ts:36](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L36)

One requesting node's current observation, independently of parent task success.

## Properties

### attempted

> **attempted**: `boolean`

Defined in: [src/resources/sdn/apply-evidence.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L40)

Whether the verified parent log records a reload attempt, not confirmed worker creation.

***

### errorCode?

> `optional` **errorCode?**: [`ErrorCode`](../type-aliases/ErrorCode.md)

Defined in: [src/resources/sdn/apply-evidence.ts:46](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L46)

Safe observation failure category only.

***

### node

> **node**: `string`

Defined in: [src/resources/sdn/apply-evidence.ts:38](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L38)

Node queried explicitly or seen in the parent's native attempt log.

***

### state

> **state**: `"error"` \| `"unknown"` \| `"pending"` \| `"available"` \| `"unavailable"`

Defined in: [src/resources/sdn/apply-evidence.ts:42](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L42)

Current observed state; unavailable means observation failed, not proof the node is down.

***

### workerResult

> **workerResult**: `"unknown"`

Defined in: [src/resources/sdn/apply-evidence.ts:48](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L48)

Native parent does not publish child UPIDs/results; these are never inferred from history.

***

### zones

> **zones**: readonly [`SDNZoneObservation`](SDNZoneObservation.md)[]

Defined in: [src/resources/sdn/apply-evidence.ts:44](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L44)

Native current zone observations.
