# Interface: HAConfig

Defined in: [src/resources/ha/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L19)

Native HA resource policy. Defaults and constraints are enforced by Proxmox.

## Properties

### auto-rebalance?

> `optional` **auto-rebalance?**: `boolean`

Defined in: [src/resources/ha/index.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L23)

Permit native automatic rebalancing.

***

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/ha/index.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L26)

Human-readable description.

***

### failback?

> `optional` **failback?**: `boolean`

Defined in: [src/resources/ha/index.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L22)

Automatically return to higher priority node.

***

### group?

> `optional` **group?**: `string`

Defined in: [src/resources/ha/index.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L21)

Legacy group, unavailable after migration to HA rules.

***

### max\_relocate?

> `optional` **max\_relocate?**: `number`

Defined in: [src/resources/ha/index.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L25)

Maximum relocation attempts.

***

### max\_restart?

> `optional` **max\_restart?**: `number`

Defined in: [src/resources/ha/index.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L24)

Maximum local start retries.

***

### state?

> `optional` **state?**: [`HAState`](../type-aliases/HAState.md)

Defined in: [src/resources/ha/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L20)

Desired service state; does not prove convergence.
