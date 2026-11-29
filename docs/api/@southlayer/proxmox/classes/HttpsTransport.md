# Class: HttpsTransport

Defined in: [src/core/transport.ts:243](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L243)

Owned HTTPS pool with explicit trust verification, bounded admission and no retries.

## Implements

- [`Transport`](../interfaces/Transport.md)

## Constructors

### Constructor

> **new HttpsTransport**(`options`): `HttpsTransport`

Defined in: [src/core/transport.ts:258](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L258)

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

Defined in: [src/core/transport.ts:287](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L287)

Aborts local requests and destroys owned sockets; never cancels remote tasks. Idempotent.

#### Returns

`void`

***

### request()

> **request**(`options`, `headers`): `Promise`\<`unknown`\>

Defined in: [src/core/transport.ts:298](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L298)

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
