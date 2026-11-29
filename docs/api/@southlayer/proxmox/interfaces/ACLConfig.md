# Interface: ACLConfig

Defined in: src/resources/access/types.ts:27

Explicit ACL assignment/removal targets and native propagation.

## Properties

### groups?

> `optional` **groups?**: `string`

Defined in: src/resources/access/types.ts:31

Comma-separated group IDs.

***

### path

> **path**: `string`

Defined in: src/resources/access/types.ts:28

Absolute native resource ACL path.

***

### propagate?

> `optional` **propagate?**: `boolean`

Defined in: src/resources/access/types.ts:33

Inherit to descendants; native default true.

***

### roles

> **roles**: `string`

Defined in: src/resources/access/types.ts:29

Comma-separated native role IDs.

***

### tokens?

> `optional` **tokens?**: `string`

Defined in: src/resources/access/types.ts:32

Comma-separated full token IDs.

***

### users?

> `optional` **users?**: `string`

Defined in: src/resources/access/types.ts:30

Comma-separated user IDs.
