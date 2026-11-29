# Class: ConsoleSession

Defined in: src/resources/console/index.ts:22

Sensitive native proxy descriptor; owns no WebSocket, polling or remote cleanup.

## Methods

### close()

> **close**(): `void`

Defined in: src/resources/console/index.ts:53

Drops local credential references; does not terminate a remote task or caller-owned connection.

#### Returns

`void`

***

### credentials()

> **credentials**(): [`ConsoleCredentials`](../interfaces/ConsoleCredentials.md)

Defined in: src/resources/console/index.ts:32

Returns a fresh sensitive snapshot for an application-owned authenticated proxy.

#### Returns

[`ConsoleCredentials`](../interfaces/ConsoleCredentials.md)

***

### toJSON()

> **toJSON**(): `Record`\<`string`, `never`\>

Defined in: src/resources/console/index.ts:57

Prevents automatic JSON serialization of credentials.

#### Returns

`Record`\<`string`, `never`\>

***

### websocket()

> **websocket**(): `object`

Defined in: src/resources/console/index.ts:39

Returns the decoded upgrade path and sensitive query; caller supplies trusted origin, HTTP auth and TLS.

#### Returns

##### parameters

> **parameters**: `object`

Sensitive native upgrade query.

###### parameters.port

> **port**: `number`

Proxy port.

###### parameters.vncticket

> **vncticket**: `string`

Short-lived ticket.

##### path

> **path**: `string`[]

API-root-relative decoded path.
