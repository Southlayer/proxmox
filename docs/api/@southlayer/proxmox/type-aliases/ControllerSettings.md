# Type Alias: ControllerSettings

> **ControllerSettings** = `object` & (\{ `bgp-multipath-as-path-relax?`: `boolean`; `ebgp?`: `boolean`; `ebgp-multihop?`: `number`; `loopback?`: `string`; `node`: `string`; `type`: `"bgp"`; \} \| \{ `bgp-mode?`: `"auto"` \| `"external"` \| `"internal"`; `ebgp-multihop?`: `number`; `fabric?`: `string`; `nodes?`: readonly `string`[]; `peer-group-name?`: `string`; `type`: `"evpn"`; \})

Defined in: [src/resources/sdn/controllers.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L25)

Verified native BGP/EVPN controller definition; no protocol engine in the SDK.

## Type Declaration

### asn

> **asn**: `number`

BGP Autonomous System number, 0–4294967295.

### peers?

> `optional` **peers?**: readonly `string`[]

Explicit peer addresses.

### route-map-in?

> `optional` **route-map-in?**: `string`

Native inbound route-map reference; desired configuration only until explicit apply.

### route-map-out?

> `optional` **route-map-out?**: `string`

Native outbound route-map reference; native SDN.Use/Allocate checks remain authoritative.
