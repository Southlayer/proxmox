# Class: GuestFiles

Defined in: [src/resources/guest-agent/files.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/files.ts#L46)

Guest-only file operations; privileged access must not be exposed to untrusted tenants.

## Methods

### read()

> **read**(`path`, `options?`): `Promise`\<[`GuestFileContent`](../interfaces/GuestFileContent.md)\<`string`\>\>

Defined in: [src/resources/guest-agent/files.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/files.ts#L52)

Reads bounded UTF-8 text and native truncation metadata; never reads a local file.

#### Parameters

##### path

`string`

##### options?

[`GuestFileReadOptions`](../interfaces/GuestFileReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestFileContent`](../interfaces/GuestFileContent.md)\<`string`\>\>

***

### readBinary()

> **readBinary**(`path`, `options?`): `Promise`\<[`GuestFileContent`](../interfaces/GuestFileContent.md)\<`Uint8Array`\<`ArrayBufferLike`\>\>\>

Defined in: [src/resources/guest-agent/files.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/files.ts#L69)

Reads binary data using decode=0; rejects malformed Base64 instead of losing bytes.

#### Parameters

##### path

`string`

##### options?

[`GuestFileReadOptions`](../interfaces/GuestFileReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestFileContent`](../interfaces/GuestFileContent.md)\<`Uint8Array`\<`ArrayBufferLike`\>\>\>

***

### write()

> **write**(`path`, `content`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/guest-agent/files.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/files.ts#L109)

Explicitly overwrites/truncates a guest file with UTF-8 text; never retries writes.

#### Parameters

##### path

`string`

##### content

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### writeBinary()

> **writeBinary**(`path`, `content`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/guest-agent/files.ts:130](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/files.ts#L130)

Explicitly overwrites a guest file with bytes; no append/streaming/host I/O.

#### Parameters

##### path

`string`

Guest path, including Windows paths where supported by the agent.

##### content

`Uint8Array`

Bounded bytes; Base64/form overhead can lower the usable limit.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation; cancellation does not roll back remote writes.

#### Returns

`Promise`\<`void`\>

#### Throws

Includes unknown outcome after ambiguous submitted writes.
