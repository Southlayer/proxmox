# Type Alias: ControllerSettings

> **ControllerSettings** = `object` & (\{ `bgp-multipath-as-path-relax?`: `boolean`; `ebgp?`: `boolean`; `ebgp-multihop?`: `number`; `loopback?`: `string`; `node`: `string`; `type`: `"bgp"`; \} \| \{ `bgp-mode?`: `"auto"` \| `"external"` \| `"internal"`; `ebgp-multihop?`: `number`; `nodes?`: readonly `string`[]; `peer-group-name?`: `string`; `type`: `"evpn"`; \})

Defined in: [src/resources/sdn/controllers.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L23)

Verified native BGP/EVPN controller definition; no protocol engine in the SDK.

## Type Declaration

### asn

> **asn**: `number`

BGP Autonomous System number, 0–4294967295.

### peers?

> `optional` **peers?**: readonly `string`[]

Explicit peer addresses.
