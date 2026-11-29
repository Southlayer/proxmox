# Interface: Transport

Defined in: [src/core/transport.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L55)

Caller-owned injectable response boundary; no endpoint-specific type assertions.

## Methods

### request()

> **request**(`options`, `headers`): `Promise`\<`unknown`\>

Defined in: [src/core/transport.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L63)

Performs one request and consumes its response.

#### Parameters

##### options

[`RequestOptions`](RequestOptions.md)

Validated request snapshot.

##### headers

`Readonly`\<`Record`\<`string`, `string`\>\>

Sensitive authentication headers; never log or retain them unnecessarily.

#### Returns

`Promise`\<`unknown`\>

Unwrapped native data, including null or undefined for empty success.

#### Throws

For validation, HTTP, network or cancellation failures.
