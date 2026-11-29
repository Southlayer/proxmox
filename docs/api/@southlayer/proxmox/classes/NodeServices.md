# Class: NodeServices

Defined in: src/resources/nodes/system.ts:46

Explicit host service collection and lifecycle requests.

## Methods

### action()

> **action**(`service`, `action`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/nodes/system.ts:74

Requests start/stop/restart/reload once; requires Sys.Modify and may interrupt management.

#### Parameters

##### service

`string`

##### action

`"stop"` \| `"reload"` \| `"start"` \| `"restart"`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: src/resources/nodes/system.ts:54

Lists native services and states; requires Sys.Audit on node.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### state()

> **state**(`service`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: src/resources/nodes/system.ts:61

Reads native state for an explicit managed service ID.

#### Parameters

##### service

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>
