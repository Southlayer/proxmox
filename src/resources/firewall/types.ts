import type { ReadOptions } from "../../shared/data.js";
/** Verified native firewall contexts; their capabilities differ. */
export type FirewallScope = "datacenter" | "node" | "vm" | "vnet" | "group";
/** Native rule logging severity, including explicit disabled logging. */
export type FirewallLogLevel =
  | "emerg"
  | "alert"
  | "crit"
  | "err"
  | "warning"
  | "notice"
  | "info"
  | "debug"
  | "nolog";
/** Native packet actions; group references use a separate direction/action combination. */
export type FirewallAction = "ACCEPT" | "DROP" | "REJECT";
/** Optimistic native digest and field removal controls. */
export interface FirewallWriteOptions extends ReadOptions {
  /** Native object/list digest, where supported by the operation. */
  digest?: string;
  /** Explicit native field names, never supplied high-level aliases. */
  delete?: string;
}
/** Rule match fields; omission means native policy rather than an SDK-invented default. */
export interface FirewallRuleMatch {
  /** IP protocol name or decimal protocol ID, interpreted by Proxmox. */
  protocol?: string;
  /** Native IP/CIDR/list/range, alias or +IP-set reference. */
  source?: string;
  /** Native destination specification. */
  destination?: string;
  /** Native port/service/range list, e.g. 443 or 8000:8010. */
  destinationPort?: string;
  /** Native source port/service/range list. */
  sourcePort?: string;
  /** Explicit enablement. Omitted native newly-created rules remain disabled. */
  enabled?: boolean;
  /** Optional one-line administrative comment. */
  comment?: string;
  /** Native log severity. */
  log?: FirewallLogLevel;
  /** Guest config key (net0) or native host interface, where scope permits. */
  interface?: string;
  /** Native predefined macro name; compatibility is checked by Proxmox. */
  macro?: string;
  /** Native named ICMP/ICMPv6 type; protocol must match. */
  icmpType?: string;
}
/** Explicit packet rule or reusable group reference. */
export type FirewallRuleConfiguration = FirewallRuleMatch &
  (
    | {
        /** Packet direction; supported scopes differ. */ direction:
          "in" | "out" | "forward";
        /** Packet action. */ action: FirewallAction;
      }
    | {
        /** Native reusable group reference. */ direction: "group";
        /** Existing cluster security group name. */ action: string;
      }
  );
/** Partial rule changes; native field removals are separate controls. */
export type FirewallRuleUpdate = FirewallRuleMatch & {
  /** Updated direction, if needed. */ direction?:
    "in" | "out" | "forward" | "group";
  /** Updated packet action or group reference. */ action?: string;
};
/** Normalized rule identity and native evidence, including digests and future fields. */
export interface FirewallRuleInfo {
  /** Zero-based position; concurrent inserts/reordering can invalidate it. */
  position: number;
  /** Native rule type. */
  direction: string;
  /** Native action or security group name. */
  action: string;
  /** Native enable flag when reported. */
  enabled?: boolean | undefined;
  /** Native list digest, when provided. */
  digest?: string | undefined;
  /** Native protocol, if supplied. */
  protocol?: string | undefined;
  /** Native source expression, if supplied. */
  source?: string | undefined;
  /** Native destination expression, if supplied. */
  destination?: string | undefined;
  /** All native fields, including future matches and validation metadata. */
  raw: Readonly<Record<string, unknown>>;
}
/** Scope-sensitive native options. Unsupported fields fail before dispatch, not silently ignored. */
export interface FirewallOptionsConfiguration {
  /** Explicit firewall activation/deactivation; never inserted automatically. */
  enable?: boolean;
  /** Native inbound default policy; not supported by node/VNet options. */
  policy_in?: FirewallAction;
  /** Native outbound default policy; not supported by node/VNet options. */
  policy_out?: FirewallAction;
  /** Native forward policy, datacenter/VNet only. */
  policy_forward?: "ACCEPT" | "DROP";
  /** Guest MAC filtering. */
  macfilter?: boolean;
  /** Guest IP anti-spoof filtering. */
  ipfilter?: boolean;
  /** Guest DHCP permission. */
  dhcp?: boolean;
  /** Native Neighbor Discovery permission, VM/node scopes. */
  ndp?: boolean;
  /** Guest Router Advertisement permission. */
  radv?: boolean;
  /** Datacenter ebtables permission. */
  ebtables?: boolean;
  /** Explicit node nftables backend selection. */
  nftables?: boolean;
  /** Native incoming packet log severity. */
  log_level_in?: FirewallLogLevel;
  /** Native outgoing packet log severity. */
  log_level_out?: FirewallLogLevel;
  /** Native forwarded packet log severity. */
  log_level_forward?: FirewallLogLevel;
}
/** Native options response; absent settings do not acquire SDK defaults. */
export interface FirewallOptionsInfo {
  /** Native activation flag when reported; no effective policy is inferred. */
  enabled?: boolean | undefined;
  /** Explicit native inbound policy, if configured. */
  policyIn?: string | undefined;
  /** Explicit native outbound policy, if configured. */
  policyOut?: string | undefined;
  /** Explicit native forwarding policy, if configured. */
  policyForward?: string | undefined;
  /** Guest MAC filtering flag when reported. */
  macFilter?: boolean | undefined;
  /** Guest IP filtering flag when reported. */
  ipFilter?: boolean | undefined;
  /** Native digest when reported. */
  digest?: string | undefined;
  /** All native fields, including version/backend-specific settings. */
  raw: Readonly<Record<string, unknown>>;
}
