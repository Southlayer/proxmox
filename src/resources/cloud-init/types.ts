import type { ConfigUpdateOptions } from "../qemu/types.js";

/** Static CIDR addressing or an explicit native automatic mode; gateways require static addresses. */
export type IPv4Config =
  | {
      /** Static IPv4 CIDR. */ address: string;
      /** Optional IPv4 gateway. */ gateway?: string;
      /** Static shape excludes automatic mode. */ mode?: never;
    }
  | {
      /** Native DHCP. */ mode: "dhcp";
      /** No static CIDR in DHCP mode. */ address?: never;
      /** No static gateway in DHCP mode. */ gateway?: never;
    };
/** Native IPv6 addressing; auto is SLAAC, dhcp uses DHCPv6. */
export type IPv6Config =
  | {
      /** Static IPv6 CIDR. */ address: string;
      /** Optional IPv6 gateway. */ gateway?: string;
      /** Static shape excludes automatic mode. */ mode?: never;
    }
  | {
      /** Documented automatic addressing. */ mode: "auto" | "dhcp";
      /** No static CIDR in automatic mode. */ address?: never;
      /** No static gateway in automatic mode. */ gateway?: never;
    };
/** Native per-interface addressing; omitted families follow upstream behavior, not SDK defaults. */
export interface CloudInitNetwork {
  /** IPv4 addressing. */
  ipv4?: IPv4Config;
  /** IPv6 addressing. */
  ipv6?: IPv6Config;
}
/** Existing snippet references; deploying new content is separate from referencing existing files. */
export interface SnippetReferences {
  /** Replaces automatically generated user-data. */
  user?: string;
  /** Replaces generated network-data. */
  network?: string;
  /** Replaces generated metadata. */
  meta?: string;
  /** Replaces vendor-data where supported by the datasource/guest. */
  vendor?: string;
}
/** Typed native Cloud-Init configuration with decoded public keys and structured addressing. */
export interface NativeCloudInitConfig {
  /** Guest username, not a Proxmox authentication identity. */
  username?: string;
  /** Sensitive native password/hash; prefer public-key authentication. Never automatically logged. */
  password?: string;
  /** Decoded OpenSSH public keys; serialized once into native URL-encoded sshkeys. */
  sshKeys?: readonly string[];
  /** DNS server IP addresses. */
  dns?: readonly string[];
  /** DNS search domains. */
  searchDomains?: readonly string[];
  /** net0–net31 addressing, keyed by canonical decimal index. */
  networks?: Readonly<Record<number, CloudInitNetwork>>;
  /** Datasource image format; guest compatibility is application-specific. */
  type?: "nocloud" | "configdrive2" | "opennebula";
  /** Native automatic package upgrade flag. */
  upgrade?: boolean;
  /** Existing snippet volume references. */
  custom?: SnippetReferences;
}
/** Builder/plain-object snapshot; payloads require an explicit provider before native configuration. */
export interface CloudInitConfiguration {
  /** Ordered literal guest commands; generated runner stops at the first nonzero exit. */
  commands?: readonly (readonly string[])[];
  /** Generated JSON-compatible cloud-config directives, kept separate from opaque YAML. */
  cloudConfig?: import("./data.js").CloudConfigDocument;
  /** Native settings remain separate from custom payload bytes. */
  native: NativeCloudInitConfig;
  /** Custom user-data, replacing automatically generated user-data. */
  userData?: string;
  /** Custom network-data, replacing generated addressing. */
  networkData?: string;
  /** Custom provider-specific metadata. */
  metaData?: string;
  /** Custom vendor-data; support varies by datasource/guest. */
  vendorData?: string;
}
/** Native read result preserves unnormalized native values and masked password semantics. */
export interface CloudInitReadConfiguration {
  /** Complete native Cloud-Init fields, including future fields; potentially sensitive. */
  raw: Readonly<Record<string, unknown>>;
  /** VM configuration digest when available. */
  digest?: string | undefined;
}
/** Explicit acknowledgement for user-data replacement; no VM starts or restarts automatically. */
export interface CloudInitConfigureOptions extends ConfigUpdateOptions {
  /** Explicitly stop referencing selected custom families and use native generated data; never deletes remote files. */
  replaceCustom?: readonly ("user" | "network" | "meta" | "vendor")[];
  /** Optional explicit exclusive snippet deployment adapter; no SSH/provider implementation is bundled. */
  provider?: import("./snippets.js").SnippetProvider;
  /** Explicit snippets-capable destination storage for new payloads. */
  storage?: string;
  /** Required for custom user-data/references; application accepts replacement of existing generated identity. */
  allowUserDataReplacement?: boolean;
}
