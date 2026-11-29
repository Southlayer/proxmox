# Class: Consoles

Defined in: src/resources/console/index.ts:62

Native guest/node console creation; no frontend, handshake workaround or socket ownership.

## Methods

### spice()

> **spice**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: src/resources/console/index.ts:103

Requests sensitive QEMU remote-viewer configuration. SPICE password expires after 30 seconds upstream.

#### Parameters

##### options?

[`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### terminal()

> **terminal**(`options?`): `Promise`\<[`ConsoleSession`](ConsoleSession.md)\>

Defined in: src/resources/console/index.ts:83

Creates a guest or privileged host terminal proxy; serial selection is QEMU-only.

#### Parameters

##### options?

[`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`ConsoleSession`](ConsoleSession.md)\>

***

### vnc()

> **vnc**(`options?`): `Promise`\<[`ConsoleSession`](ConsoleSession.md)\>

Defined in: src/resources/console/index.ts:70

Creates a noVNC-compatible QEMU proxy; requires VM.Console and an existing display.

#### Parameters

##### options?

[`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ConsoleSession`](ConsoleSession.md)\>
