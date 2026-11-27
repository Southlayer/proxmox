# Function: parseUPID()

> **parseUPID**(`upid`): `Readonly`\<[`UpidInfo`](../interfaces/UpidInfo.md)\>

Defined in: [src/tasks/upid.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/upid.ts#L17)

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
