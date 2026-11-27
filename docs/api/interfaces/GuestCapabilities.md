# Interface: GuestCapabilities

Defined in: [src/resources/guest-agent/types.ts:14](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/types.ts#L14)

Capabilities reported on demand, without a permanent capability cache.

## Extends

- [`GuestRecord`](GuestRecord.md)

## Properties

### commands

> **commands**: readonly [`GuestCommand`](GuestCommand.md)[]

Defined in: [src/resources/guest-agent/types.ts:18](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/types.ts#L18)

Reported commands; availability varies by OS and agent build.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/guest-agent/types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/types.ts#L4)

Exact native fields; potentially sensitive, never automatically logged.

#### Inherited from

[`GuestRecord`](GuestRecord.md).[`raw`](GuestRecord.md#raw)

***

### version

> **version**: `string`

Defined in: [src/resources/guest-agent/types.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/types.ts#L16)

Installed guest agent version.
