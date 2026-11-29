# Class: HttpsTransport

Defined in: [src/core/transport.ts:250](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L250)

Owned HTTPS pool with explicit trust verification, bounded admission and no retries.

## Implements

- [`Transport`](../interfaces/Transport.md)

## Constructors

### Constructor

> **new HttpsTransport**(`options`): `HttpsTransport`

Defined in: [src/core/transport.ts:265](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L265)

Validates settings synchronously; opens no connection.

#### Parameters

##### options

[`TransportOptions`](../interfaces/TransportOptions.md)

Trusted deployment settings.

#### Returns

`HttpsTransport`

#### Throws

For invalid JavaScript inputs.

## Methods

### close()

> **close**(): `void`

Defined in: [src/core/transport.ts:294](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L294)

Aborts local requests and destroys owned sockets; never cancels remote tasks. Idempotent.

#### Returns

`void`

***

### request()

> **request**(`options`, `headers`): `Promise`\<`unknown`\>

Defined in: [src/core/transport.ts:305](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L305)

Validates and submits one native request without retrying.

#### Parameters

##### options

[`RequestOptions`](../interfaces/RequestOptions.md)

Decoded path, native parameters and optional cancellation.

##### headers

`Readonly`\<`Record`\<`string`, `string`\>\>

Authentication headers; invalid values fail before submission.

#### Returns

`Promise`\<`unknown`\>

Unwrapped unknown native data.

#### Throws

Includes outcomeUnknown for writes submitted without a usable outcome.

#### Implementation of

[`Transport`](../interfaces/Transport.md).[`request`](../interfaces/Transport.md#request)
