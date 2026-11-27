import type { ReadOptions } from "../../shared/data.js";
/** Verified native host interface kinds. SDN/fabric discovery remains read-only here. */
export type HostNetworkType =
  | "bridge"
  | "bond"
  | "eth"
  | "alias"
  | "vlan"
  | "OVSBridge"
  | "OVSBond"
  | "OVSPort"
  | "OVSIntPort";
/** Explicit host network configuration; can disconnect management access when applied. */
export interface HostNetworkConfiguration {
  /** Native interface name, maximum 15 characters. */
  iface: string;
  /** Native interface kind; no implicit bridge creation. */
  type: HostNetworkType;
  /** IPv4 host address and prefix. */
  cidr?: string;
  /** IPv6 host address and prefix. */
  cidr6?: string;
  /** Explicit default IPv4 gateway. */
  gateway?: string;
  /** Explicit default IPv6 gateway. */
  gateway6?: string;
  /** MTU in bytes, native 1280–65520. */
  mtu?: number;
  /** Start on node boot, not an immediate reload. */
  autostart?: boolean;
  /** IPv4/native comments. */
  comments?: string;
  /** IPv6/native comments. */
  comments6?: string;
  /** Linux bridge member interfaces. */
  bridge_ports?: readonly string[];
  /** Linux bridge VLAN awareness. */
  bridge_vlan_aware?: boolean;
  /** Native VLAN ranges, e.g. 2 4 100-200. */
  bridge_vids?: string;
  /** Linux bond member interfaces. */
  slaves?: readonly string[];
  /** Native Linux/OVS bond mode. */
  bond_mode?:
    | "balance-rr"
    | "active-backup"
    | "balance-xor"
    | "broadcast"
    | "802.3ad"
    | "balance-tlb"
    | "balance-alb"
    | "balance-slb"
    | "lacp-balance-slb"
    | "lacp-balance-tcp";
  /** Primary bond interface. */
  "bond-primary"?: string;
  /** Native transmit hashing mode. */
  bond_xmit_hash_policy?: "layer2" | "layer2+3" | "layer3+4";
  /** VLAN parent interface. */
  "vlan-raw-device"?: string;
  /** Explicit VLAN ID, 1–4094. */
  "vlan-id"?: number;
  /** OVS bridge member interfaces. */
  ovs_ports?: readonly string[];
  /** OVS bond member interfaces. */
  ovs_bonds?: readonly string[];
  /** Existing OVS bridge for a port. */
  ovs_bridge?: string;
  /** Explicit OVS VLAN tag. */
  ovs_tag?: number;
  /** Native OVS options, trusted administrative input. */
  ovs_options?: string;
  /** Native VRF master interface. */
  vrf?: string;
  /** Explicit IPv4 forwarding; never enabled implicitly. */
  "ip-forward"?: boolean;
}
/** Native host interface discovery/configuration record. */
export interface HostNetworkInfo {
  /** Interface name if reported; per-interface GET does not always include it. */
  iface?: string | undefined;
  /** Native kind, preserving future discovery-only types. */
  type: string;
  /** IPv4 configuration method, if reported. */
  method?: string | undefined;
  /** IPv6 configuration method, if reported. */
  method6?: string | undefined;
  /** Runtime active indication, if reported. */
  active?: boolean | undefined;
  /** Native MTU, if reported. */
  mtu?: number | undefined;
  /** Configured IPv4 address. */
  address?: string | undefined;
  /** Configured IPv6 address. */
  address6?: string | undefined;
  /** All native fields, including pending/native family details. */
  raw: Readonly<Record<string, unknown>>;
}
/** Host network update controls; this API exposes no configuration digest. */
export interface HostNetworkWriteOptions extends ReadOptions {
  /** Explicit native field names to remove, without supplied-field collisions. */
  delete?: readonly string[];
}
/** Desired interfaces and the native changes attribute, without guessing its format. */
export interface HostNetworkPending {
  /** Native desired configuration records. */
  interfaces: readonly HostNetworkInfo[];
  /** Native changes metadata, absent when not supplied; no fabricated rollback plan. */
  changes: unknown;
}
