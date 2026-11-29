# Type Alias: HARule

> **HARule** = [`HARuleBase`](../interfaces/HARuleBase.md) & (\{ `affinity?`: `"positive"` \| `"negative"`; `nodes`: `string`; `strict?`: `boolean`; `type`: `"node-affinity"`; \} \| \{ `affinity`: `"positive"` \| `"negative"`; `type`: `"resource-affinity"`; \})

Defined in: [src/resources/ha/index.ts:167](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L167)

Verified native node/resource affinity definitions.
