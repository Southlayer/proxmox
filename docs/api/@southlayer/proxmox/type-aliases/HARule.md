# Type Alias: HARule

> **HARule** = [`HARuleBase`](../interfaces/HARuleBase.md) & (\{ `affinity?`: `"positive"` \| `"negative"`; `nodes`: `string`; `strict?`: `boolean`; `type`: `"node-affinity"`; \} \| \{ `affinity`: `"positive"` \| `"negative"`; `type`: `"resource-affinity"`; \})

Defined in: [src/resources/ha/rules.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/rules.ts#L15)

Verified native node/resource affinity definitions.
