import { ProxmoxUnsupportedError } from "../../errors.js";
import {
  responseObject,
  optionalText,
  optionalBoolean,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { writeNetwork, sdnWriteParameters } from "../sdn/requests.js";
import type { NetworkScope } from "../sdn/requests.js";
import type {
  FirewallScope,
  FirewallOptionsInfo,
  FirewallOptionsConfiguration,
  FirewallWriteOptions,
} from "./types.js";
import { FIREWALL_LOG_LEVELS } from "./validation.js";

/** Scope-specific native option rules; node/VNet do not inherit datacenter/VM policy fields. */
const OPTION_RULES = {
  datacenter: {
    ebtables: "boolean",
    policy_in: ["ACCEPT", "REJECT", "DROP"],
    policy_out: ["ACCEPT", "REJECT", "DROP"],
    policy_forward: ["ACCEPT", "DROP"],
  },
  node: {
    nftables: "boolean",
    ndp: "boolean",
    log_level_in: FIREWALL_LOG_LEVELS,
    log_level_out: FIREWALL_LOG_LEVELS,
    log_level_forward: FIREWALL_LOG_LEVELS,
  },
  vm: {
    macfilter: "boolean",
    ipfilter: "boolean",
    dhcp: "boolean",
    ndp: "boolean",
    radv: "boolean",
    policy_in: ["ACCEPT", "REJECT", "DROP"],
    policy_out: ["ACCEPT", "REJECT", "DROP"],
    log_level_in: FIREWALL_LOG_LEVELS,
    log_level_out: FIREWALL_LOG_LEVELS,
  },
  vnet: {
    policy_forward: ["ACCEPT", "DROP"],
    log_level_forward: FIREWALL_LOG_LEVELS,
  },
} as const;
/** Native options resource; omitted fields never cause activation or default policy changes. */
export class FirewallOptions {
  /** Retains scope without reading configuration; groups have no options endpoint.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly path: readonly string[],
    private readonly kind: FirewallScope,
  ) {}
  /** Reads raw native settings and digest, preserving missing and backend-specific values. */
  async get(options: ReadOptions = {}): Promise<FirewallOptionsInfo> {
    if (this.kind === "group") {
      throw new ProxmoxUnsupportedError();
    }
    operationParameters(options, {});
    const data = responseObject(await this.scope.raw.get(this.path, options));
    return {
      enabled: optionalBoolean(data, "enable"),
      policyIn: optionalText(data, "policy_in"),
      policyOut: optionalText(data, "policy_out"),
      policyForward: optionalText(data, "policy_forward"),
      macFilter: optionalBoolean(data, "macfilter"),
      ipFilter: optionalBoolean(data, "ipfilter"),
      digest: optionalText(data, "digest"),
      raw: { ...data },
    };
  }
  /** Explicitly updates supported scope fields. Never adds enable or a default policy automatically. */
  async update(
    config: FirewallOptionsConfiguration,
    options: FirewallWriteOptions = {},
  ): Promise<void> {
    if (this.kind === "group") {
      throw new ProxmoxUnsupportedError();
    }
    const parameters = operationParameters(
      config,
      { enable: "boolean", ...OPTION_RULES[this.kind] },
      false,
    );
    if (this.kind === "datacenter" && typeof parameters.enable === "boolean") {
      parameters.enable = Number(parameters.enable);
    }
    await writeNetwork(
      this.scope,
      "put",
      this.path,
      sdnWriteParameters(options, parameters),
      options,
    );
  }
}
