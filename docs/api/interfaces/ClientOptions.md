# Interface: ClientOptions

Defined in: [src/core/client.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/client.ts#L30)

Cluster connection settings. Keep endpoint/CA configuration under application control.

## Extends

- [`TransportOptions`](TransportOptions.md)

## Properties

### auth

> **auth**: [`Authentication`](../type-aliases/Authentication.md)

Defined in: [src/core/client.ts:34](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/client.ts#L34)

Credentials scoped to this cluster.

---

### ca?

> `optional` **ca?**: `string`

Defined in: [src/core/transport.ts:70](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L70)

PEM trust roots replacing defaults; hostname verification is still required.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`ca`](TransportOptions.md#ca)

---

### concurrency?

> `optional` **concurrency?**: `number`

Defined in: [src/core/transport.ts:76](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L76)

Maximum active requests; excess requests fail without queuing. Default 16.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`concurrency`](TransportOptions.md#concurrency)

---

### endpoint

> **endpoint**: `string`

Defined in: [src/core/transport.ts:68](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L68)

HTTPS origin or exact /api2/json base; no credentials, query or fragment.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`endpoint`](TransportOptions.md#endpoint)

---

### maxResponseBytes?

> `optional` **maxResponseBytes?**: `number`

Defined in: [src/core/transport.ts:74](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L74)

Maximum response bytes buffered per request; default 1 MiB.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`maxResponseBytes`](TransportOptions.md#maxresponsebytes)

---

### taskMonitoring?

> `optional` **taskMonitoring?**: [`TaskMonitoringOptions`](TaskMonitoringOptions.md)

Defined in: [src/core/client.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/client.ts#L32)

Bounded task monitoring capacity; no background polling is started by configuration.

---

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/core/transport.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/transport.ts#L72)

Deadline covering connection and response consumption; default 15000 milliseconds.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`timeoutMs`](TransportOptions.md#timeoutms)

---

### transport?

> `optional` **transport?**: [`Transport`](Transport.md)

Defined in: [src/core/client.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/core/client.ts#L36)

Optional caller-owned transport, never closed by this client.
