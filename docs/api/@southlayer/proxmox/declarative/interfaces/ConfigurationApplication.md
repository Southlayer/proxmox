# Interface: ConfigurationApplication\<T\>

Defined in: [src/resources/declarative/application.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/application.ts#L4)

Safe native submission outcome; acknowledgements are not configuration convergence.

## Type Parameters

### T

`T`

## Properties

### errorCode?

> `optional` **errorCode?**: `string`

Defined in: [src/resources/declarative/application.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/application.ts#L8)

Safe error category; native messages/payloads are excluded.

***

### operations

> **operations**: readonly `object`[]

Defined in: [src/resources/declarative/application.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/application.ts#L10)

One native configuration batch; fields are not falsely represented as atomic independent operations.

***

### reconciliationRequired

> **reconciliationRequired**: `boolean`

Defined in: [src/resources/declarative/application.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/application.ts#L9)

True when actual native state requires explicit observation/reconciliation.

***

### result?

> `optional` **result?**: `T`

Defined in: [src/resources/declarative/application.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/application.ts#L7)

Original native task/null acknowledgement when received.

***

### status

> **status**: `"failed"` \| `"unknown"` \| `"not-submitted"` \| `"acknowledged"` \| `"submitted"`

Defined in: [src/resources/declarative/application.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/application.ts#L5)

Local submission classification, never automatic rollback/retry.
