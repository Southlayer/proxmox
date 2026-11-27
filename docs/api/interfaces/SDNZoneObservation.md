# Interface: SDNZoneObservation

Defined in: [src/resources/sdn/apply-evidence.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L27)

Current native zone state, not a worker result or exact apply-generation certificate.

## Properties

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/sdn/apply-evidence.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L33)

Complete explicit native observation.

***

### status

> **status**: `string`

Defined in: [src/resources/sdn/apply-evidence.ts:31](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L31)

Native available/pending/error or future value.

***

### zone

> **zone**: `string`

Defined in: [src/resources/sdn/apply-evidence.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/apply-evidence.ts#L29)

Native zone ID.
