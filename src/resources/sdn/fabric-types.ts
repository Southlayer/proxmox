import type { ReadOptions } from "../../shared/data.js";
/** Protocols present in the pinned native Fabric schema. */
export type FabricProtocol = "openfabric" | "ospf" | "bgp" | "wireguard";
/** Native Fabric definition; protocol-specific validity remains authoritative upstream. */
export interface FabricConfig {
  /** Explicit native protocol; changing an existing protocol is not implied. */ protocol: FabricProtocol;
  /** Dedicated-VRF simple zone; BGP/OSPF only. */ zone?: string;
  /** Native IPv4 node-prefix CIDR. */ ip_prefix?: string;
  /** Native IPv6 node-prefix CIDR. */ ip6_prefix?: string;
  /** OpenFabric hello interval seconds, 1–600. */ hello_interval?: number;
  /** OpenFabric CSNP interval seconds, 1–600. */ csnp_interval?: number;
  /** OSPF area, parsed by the native Rust implementation. */ area?: string;
  /** Verified native prefix-list reference. */ route_filter?: string;
  /** WireGuard keepalive seconds, 0–65535; zero disables. */ persistent_keepalive?: number;
  /** Native protocol/route-map redistribution compounds, repeated array entries. */ redistribute?: readonly string[];
}
/** Native Fabric node definition; internal WireGuard keys are generated/managed by Proxmox. */
export interface FabricNodeConfig {
  /** Must match the Fabric protocol. */ protocol: FabricProtocol;
  /** Native IPv4 node address. */ ip?: string;
  /** Native IPv6 node address. */ ip6?: string;
  /** Native protocol-specific interface compounds. */ interfaces?: readonly string[];
  /** WireGuard external node public key; never a private key. */ public_key?: string;
  /** Native WireGuard node role. */ role?: "internal" | "external";
  /** Native peer endpoint address. */ endpoint?: string;
  /** Native WireGuard routed CIDRs. */ allowed_ips?: readonly string[];
  /** Native WireGuard peer compounds. */ peers?: readonly string[];
}
/** Explicit native config concurrency and lock controls. */
export interface FabricWriteOptions extends ReadOptions {
  /** Native configuration SHA-1 digest. */ digest?: string;
  /** Existing native SDN lock token; SDK never acquires/relinquishes implicitly. */ lockToken?: string;
  /** Explicit native optional property removal, repeated array keys. */ delete?: readonly string[];
}
