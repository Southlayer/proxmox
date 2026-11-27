# Function: parseUPID()

> **parseUPID**(`upid`): `Readonly`\<[`UpidInfo`](../interfaces/UpidInfo.md)\>

Defined in: [src/tasks/upid.ts:17](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/upid.ts#L17)

Parses a native UPID without network activity or filesystem access.

## Parameters

### upid

`string`

Complete identifier, including the terminal colon.

## Returns

`Readonly`\<[`UpidInfo`](../interfaces/UpidInfo.md)\>

Immutable native metadata; preserves original UPID spelling.

## Throws

For invalid identifiers or SDK input size limit (8192 chars).
