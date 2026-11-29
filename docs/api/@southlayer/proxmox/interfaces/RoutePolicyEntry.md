# Interface: RoutePolicyEntry

Defined in: src/resources/sdn/routing.ts:26

Native route-map entry properties; compound rule semantics remain native.

## Properties

### action?

> `optional` **action?**: `"permit"` \| `"deny"`

Defined in: src/resources/sdn/routing.ts:27

Native permit/deny action.

***

### call?

> `optional` **call?**: `string`

Defined in: src/resources/sdn/routing.ts:31

Explicit referenced native route map.

***

### delete?

> `optional` **delete?**: readonly (`"match"` \| `"set"` \| `"call"` \| `"exit-action"`)[]

Defined in: src/resources/sdn/routing.ts:32

Explicit optional native fields to remove on update; never inferred from omission.

***

### exit-action?

> `optional` **exit-action?**: `string`

Defined in: src/resources/sdn/routing.ts:30

Native exit-action compound.

***

### match?

> `optional` **match?**: readonly `string`[]

Defined in: src/resources/sdn/routing.ts:29

Native key/value match compounds.

***

### set?

> `optional` **set?**: readonly `string`[]

Defined in: src/resources/sdn/routing.ts:28

Native key/value set compounds.
