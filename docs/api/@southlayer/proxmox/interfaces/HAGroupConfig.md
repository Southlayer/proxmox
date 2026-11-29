# Interface: HAGroupConfig

Defined in: src/resources/ha/groups.ts:7

Legacy HA group policy, rejected natively once groups have migrated to rules.

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: src/resources/ha/groups.ts:11

Description.

***

### nodes?

> `optional` **nodes?**: `string`

Defined in: src/resources/ha/groups.ts:8

Native nodes with optional numeric priority.

***

### nofailback?

> `optional` **nofailback?**: `boolean`

Defined in: src/resources/ha/groups.ts:10

Prevent automatic return to higher-priority nodes.

***

### restricted?

> `optional` **restricted?**: `boolean`

Defined in: src/resources/ha/groups.ts:9

Restrict guests to this group; no eligible node can mean stopped guests.
