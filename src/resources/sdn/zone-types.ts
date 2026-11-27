/** Common native zone settings; no DNS, DHCP or routing is enabled implicitly. */
export interface ZoneCommon {
  /** Native ID, 2–8 alphanumeric characters starting with a letter. */
  id: string;
  /** Deployment node restrictions; omitted means native cluster policy. */
  nodes?: readonly string[];
  /** Maximum transmission unit in bytes. */
  mtu?: number;
  /** Existing IPAM backend ID. */
  ipam?: string;
  /** Existing DNS backend ID. */
  dns?: string;
  /** Existing reverse DNS backend ID. */
  reversedns?: string;
  /** DNS domain managed by the selected backend. */
  dnszone?: string;
}
/** Explicit route installed only in a Simple zone's dedicated VRF. */
export interface SDNStaticRoute {
  /** Destination CIDR; default routes are supported. */
  prefix: string;
  /** Next-hop address of matching family. */
  via?: string;
  /** Explicit outgoing interface; required for link-local IPv6 next hops. */
  iface?: string;
  /** Native administrative distance, 1–255. */
  distance?: number;
}
/** Supported zone-specific options; unsupported combinations fail before dispatch. */
export type ZoneConfiguration = ZoneCommon &
  (
    | {
        /** Native Simple zone. */ type: "simple";
        /** Explicit native DHCP backend. */ dhcp?: "dnsmasq";
        /** Isolate routing in a dedicated VRF. */ "dedicated-vrf"?: boolean;
        /** Explicit routes requiring dedicated-vrf. */ route?: readonly SDNStaticRoute[];
      }
    | {
        /** Native VLAN zone. */ type: "vlan";
        /** Existing host bridge. */ bridge: string;
        /** Explicit MAC learning restriction. */ "bridge-disable-mac-learning"?: boolean;
      }
    | {
        /** Native QinQ zone. */ type: "qinq";
        /** Existing host bridge. */ bridge: string;
        /** Outer VLAN tag, 1–4094. */ tag: number;
        /** Outer VLAN protocol. */ "vlan-protocol"?: "802.1q" | "802.1ad";
        /** Explicit MAC learning restriction. */ "bridge-disable-mac-learning"?: boolean;
      }
    | {
        /** Native VXLAN zone. */ type: "vxlan";
        /** Node peer addresses, not an isolation guarantee. */ peers: readonly string[];
        /** UDP tunnel port. */ "vxlan-port"?: number;
      }
    | {
        /** Native EVPN zone. */ type: "evpn";
        /** Existing EVPN controller ID. */ controller: string;
        /** VRF VNI, 1–16777215. */ "vrf-vxlan": number;
        /** Exit node list. */ exitnodes?: readonly string[];
        /** Enable explicit local exit routing. */ "exitnodes-local-routing"?: boolean;
        /** Preferred exit node. */ "exitnodes-primary"?: string;
        /** Advertise subnet routes. */ "advertise-subnets"?: boolean;
        /** Native imported route targets. */ "rt-import"?: string;
        /** Anycast router MAC. */ mac?: string;
        /** Disable native ARP/ND suppression. */ "disable-arp-nd-suppression"?: boolean;
        /** UDP tunnel port. */ "vxlan-port"?: number;
      }
  );
/** Native updates retain their zone type explicitly to validate compatible fields. */
export type ZoneUpdate = Partial<ZoneConfiguration> & {
  /** Existing native zone type, used for validation only. */ type: ZoneConfiguration["type"];
};
