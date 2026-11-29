# Class: RawApi

Defined in: [src/core/client.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L64)

Native API escape hatch. Responses remain unknown; callers validate endpoint-specific data.
Path strings are relative to /api2/json and may start with a single slash.

## Example

```ts
await client.raw.get('/nodes/pve01/status', { signal });
```

## Constructors

### Constructor

> **new RawApi**(`send`): `RawApi`

Defined in: [src/core/client.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L69)

Shares the client's authenticated request workflow; construction performs no I/O.

#### Parameters

##### send

(`options`) => `Promise`\<`unknown`\>

Callback responsible for authentication, dispatch and lifecycle.

#### Returns

`RawApi`

## Methods

### delete()

> **delete**(`path`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/core/client.ts:107](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L107)

Explicitly requests a native deletion; potentially destructive, never retried.

#### Parameters

##### path

[`ApiPath`](../type-aliases/ApiPath.md)

API-root-relative string or decoded segments.

##### options?

[`RawOptions`](../type-aliases/RawOptions.md) = `{}`

Native query parameters and local cancellation.

#### Returns

`Promise`\<`unknown`\>

Unwrapped response without inventing a uniform deletion result.

#### Throws

Local cancellation does not undo a remote deletion.

***

### get()

> **get**(`path`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/core/client.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L77)

Reads native data once. Required privileges depend on the chosen endpoint.

#### Parameters

##### path

[`ApiPath`](../type-aliases/ApiPath.md)

API-root-relative string or decoded segments.

##### options?

[`RawOptions`](../type-aliases/RawOptions.md) = `{}`

Query parameters and local cancellation.

#### Returns

`Promise`\<`unknown`\>

Native unwrapped data; null differs from undefined empty success.

#### Throws

For invalid input, auth, network, timeout or cancellation.

***

### post()

> **post**(`path`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/core/client.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L87)

Submits a native write once; may start remote tasks or change configuration.

#### Parameters

##### path

[`ApiPath`](../type-aliases/ApiPath.md)

API-root-relative string or decoded segments.

##### options?

[`RawOptions`](../type-aliases/RawOptions.md) = `{}`

Native form parameters and local cancellation.

#### Returns

`Promise`\<`unknown`\>

Native data, including a bare UPID if the endpoint supplies one.

#### Throws

Check outcomeUnknown before deciding whether to resubmit.

***

### put()

> **put**(`path`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/core/client.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L97)

Updates native configuration once, without automatic retries.

#### Parameters

##### path

[`ApiPath`](../type-aliases/ApiPath.md)

API-root-relative string or decoded segments.

##### options?

[`RawOptions`](../type-aliases/RawOptions.md) = `{}`

Native form parameters and local cancellation.

#### Returns

`Promise`\<`unknown`\>

Unwrapped data; does not imply remote task completion.

#### Throws

A submitted write may have an unknown remote outcome.
