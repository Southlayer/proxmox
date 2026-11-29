# Interface: HAConfig

Defined in: src/resources/ha/index.ts:17

Native HA resource policy. Defaults and constraints are enforced by Proxmox.

## Properties

### auto-rebalance?

> `optional` **auto-rebalance?**: `boolean`

Defined in: src/resources/ha/index.ts:21

Permit native automatic rebalancing.

***

### comment?

> `optional` **comment?**: `string`

Defined in: src/resources/ha/index.ts:24

Human-readable description.

***

### failback?

> `optional` **failback?**: `boolean`

Defined in: src/resources/ha/index.ts:20

Automatically return to higher priority node.

***

### group?

> `optional` **group?**: `string`

Defined in: src/resources/ha/index.ts:19

Legacy group, unavailable after migration to HA rules.

***

### max\_relocate?

> `optional` **max\_relocate?**: `number`

Defined in: src/resources/ha/index.ts:23

Maximum relocation attempts.

***

### max\_restart?

> `optional` **max\_restart?**: `number`

Defined in: src/resources/ha/index.ts:22

Maximum local start retries.

***

### state?

> `optional` **state?**: [`HAState`](../type-aliases/HAState.md)

Defined in: src/resources/ha/index.ts:18

Desired service state; does not prove convergence.
