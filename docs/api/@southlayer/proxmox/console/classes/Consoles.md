# Class: Consoles

Defined in: [src/resources/console/index.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/console/index.ts#L63)

Native guest/node console creation; no frontend, handshake workaround or socket ownership.

## Methods

### spice()

> **spice**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/console/index.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/console/index.ts#L104)

Requests sensitive QEMU remote-viewer configuration. SPICE password expires after 30 seconds upstream.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### terminal()

> **terminal**(`options?`): `Promise`\<[`ConsoleSession`](ConsoleSession.md)\>

Defined in: [src/resources/console/index.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/console/index.ts#L84)

Creates a guest or privileged host terminal proxy; serial selection is QEMU-only.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`ConsoleSession`](ConsoleSession.md)\>

***

### vnc()

> **vnc**(`options?`): `Promise`\<[`ConsoleSession`](ConsoleSession.md)\>

Defined in: [src/resources/console/index.ts:71](https://github.com/Southlayer/proxmox/blob/main/src/resources/console/index.ts#L71)

Creates a noVNC-compatible QEMU proxy; requires VM.Console and an existing display.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ConsoleSession`](ConsoleSession.md)\>
