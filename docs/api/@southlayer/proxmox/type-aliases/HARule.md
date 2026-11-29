# Type Alias: HARule

> **HARule** = [`HARuleBase`](../interfaces/HARuleBase.md) & (\{ `affinity?`: `"positive"` \| `"negative"`; `nodes`: `string`; `strict?`: `boolean`; `type`: `"node-affinity"`; \} \| \{ `affinity`: `"positive"` \| `"negative"`; `type`: `"resource-affinity"`; \})

Defined in: src/resources/ha/rules.ts:15

Verified native node/resource affinity definitions.
