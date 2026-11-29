# Class: NodeSystem

Defined in: [src/resources/nodes/system.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L95)

Native host administration, separate from guest orchestration or arbitrary shell execution.

## Properties

### services

> `readonly` **services**: [`NodeServices`](NodeServices.md)

Defined in: [src/resources/nodes/system.ts:96](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L96)

Explicit native service access.

## Methods

### capabilities()

> **capabilities**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/nodes/system.ts:183](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L183)

Reads the native capability index; does not claim compatibility from index presence alone.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### configureDNS()

> **configureDNS**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/nodes/system.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L113)

Writes explicit host resolvers; native side effects may restart postfix and affect management resolution.

#### Parameters

##### config

[`NodeDNSConfig`](../interfaces/NodeDNSConfig.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### dns()

> **dns**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/nodes/system.ts:107](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L107)

Reads DNS configuration; requires Sys.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### journal()

> **journal**(`options?`): `Promise`\<(`string` \| `Record`\<`string`, `unknown`\>)[]\>

Defined in: [src/resources/nodes/system.ts:213](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L213)

Reads a finite native journal page; conflicting cursor/range/tail options fail before dispatch.

#### Parameters

##### options?

[`NodeJournalOptions`](../interfaces/NodeJournalOptions.md) = `{}`

#### Returns

`Promise`\<(`string` \| `Record`\<`string`, `unknown`\>)[]\>

***

### logs()

> **logs**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/nodes/system.ts:192](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L192)

Reads bounded system log lines; caller owns sensitive log data. Requires Sys.Syslog.

#### Parameters

##### options?

[`NodeLogOptions`](../interfaces/NodeLogOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### power()

> **power**(`command`, `options`): `Promise`\<`unknown`\>

Defined in: [src/resources/nodes/system.ts:255](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L255)

Submits explicit host reboot/shutdown, returning native null acknowledgement rather than a task.

#### Parameters

##### command

`"shutdown"` \| `"reboot"`

##### options

[`ReadOptions`](../interfaces/ReadOptions.md) & `object`

#### Returns

`Promise`\<`unknown`\>

***

### repositories()

> **repositories**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/nodes/system.ts:167](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L167)

Reads native repository metadata; never enables/disables repositories.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### subscription()

> **subscription**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/nodes/system.ts:175](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L175)

Reads subscription metadata; response may contain sensitive subscription identifiers.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### time()

> **time**(`options?`): `Promise`\<[`NodeTime`](../interfaces/NodeTime.md)\>

Defined in: [src/resources/nodes/system.ts:137](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L137)

Reads native wall-clock/timezone information.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`NodeTime`](../interfaces/NodeTime.md)\>

***

### timezone()

> **timezone**(`timezone`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/nodes/system.ts:148](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L148)

Sets host timezone only; requires Sys.Modify. Never sets arbitrary wall-clock time.

#### Parameters

##### timezone

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### updates()

> **updates**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/nodes/system.ts:160](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L160)

Reads available update metadata only; never refreshes apt or installs packages implicitly.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
