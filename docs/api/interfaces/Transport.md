# Interface: Transport

Defined in: [src/core/transport.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L52)

Caller-owned injectable response boundary; no endpoint-specific type assertions.

## Methods

### request()

> **request**(`options`, `headers`): `Promise`\<`unknown`\>

Defined in: [src/core/transport.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L60)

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
