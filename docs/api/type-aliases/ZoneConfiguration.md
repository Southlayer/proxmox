# Type Alias: ZoneConfiguration

> **ZoneConfiguration** = [`ZoneCommon`](../interfaces/ZoneCommon.md) & (\{ `dedicated-vrf?`: `boolean`; `dhcp?`: `"dnsmasq"`; `route?`: readonly [`SDNStaticRoute`](../interfaces/SDNStaticRoute.md)[]; `type`: `"simple"`; \} \| \{ `bridge`: `string`; `bridge-disable-mac-learning?`: `boolean`; `type`: `"vlan"`; \} \| \{ `bridge`: `string`; `bridge-disable-mac-learning?`: `boolean`; `tag`: `number`; `type`: `"qinq"`; `vlan-protocol?`: `"802.1q"` \| `"802.1ad"`; \} \| \{ `peers`: readonly `string`[]; `type`: `"vxlan"`; `vxlan-port?`: `number`; \} \| \{ `advertise-subnets?`: `boolean`; `controller`: `string`; `disable-arp-nd-suppression?`: `boolean`; `exitnodes?`: readonly `string`[]; `exitnodes-local-routing?`: `boolean`; `exitnodes-primary?`: `string`; `mac?`: `string`; `rt-import?`: `string`; `type`: `"evpn"`; `vrf-vxlan`: `number`; `vxlan-port?`: `number`; \})

Defined in: [src/resources/sdn/zone-types.ts:30](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L30)

Supported zone-specific options; unsupported combinations fail before dispatch.
