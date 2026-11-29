# Interface: PrefixPolicyEntry

Defined in: src/resources/sdn/routing.ts:18

Native prefix-list item, without inventing a route execution engine.

## Properties

### action

> **action**: `"permit"` \| `"deny"`

Defined in: src/resources/sdn/routing.ts:19

Permit or deny the prefix.

***

### ge?

> `optional` **ge?**: `number`

Defined in: src/resources/sdn/routing.ts:22

Minimum matching prefix length.

***

### le?

> `optional` **le?**: `number`

Defined in: src/resources/sdn/routing.ts:21

Maximum matching prefix length.

***

### prefix

> **prefix**: `string`

Defined in: src/resources/sdn/routing.ts:20

IPv4/IPv6 native prefix.

***

### seq?

> `optional` **seq?**: `number`

Defined in: src/resources/sdn/routing.ts:23

Native sequence, 1–4294967295.
