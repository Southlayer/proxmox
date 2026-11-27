import { ProxmoxUnsupportedError, throwValidationError } from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { NetworkScope } from "../sdn/requests.js";
import type { FirewallScope } from "./types.js";
import { FirewallRules } from "./rules.js";
import { FirewallOptions } from "./options.js";
import { FirewallAliases } from "./aliases.js";
import { FirewallIPSets } from "./ipsets.js";
import { FirewallSecurityGroups } from "./groups.js";

/** Native predefined firewall macro metadata. */
export interface FirewallMacro {
  /** Native macro name, selected explicitly in rule configurations. */
  name: string;
  /** Native description, when reported. */
  description?: string | undefined;
  /** Complete native fields. */
  raw: Readonly<Record<string, unknown>>;
}
/** Parses native macro metadata without executing or expanding a macro locally. */
function firewallMacro(value: unknown): FirewallMacro {
  const data = responseObject(value);
  return {
    name: textField(data, "macro"),
    description: optionalText(data, "descr"),
    raw: { ...data },
  };
}
/** Scope-aware native firewall; no activation, apply, guest mutation or background polling is implicit. */
export class Firewall {
  private rulesResource?: FirewallRules;
  private optionsResource?: FirewallOptions;
  private aliasesResource?: FirewallAliases;
  private setsResource?: FirewallIPSets;
  private groupsResource?: FirewallSecurityGroups;
  /** Lazy native rules with verified direction/interface restrictions for this scope. */
  get rules(): FirewallRules {
    return (this.rulesResource ??= new FirewallRules(
      this.scope,
      [...this.path, "rules"],
      this.kind,
    ));
  }
  /** Lazy native options; update never adds activation or default policy fields automatically. */
  get options(): FirewallOptions {
    return (this.optionsResource ??= new FirewallOptions(
      this.scope,
      [...this.path, "options"],
      this.kind,
    ));
  }
  /** Native aliases exist at datacenter and VM scopes only. */
  get aliases(): FirewallAliases {
    if (this.kind !== "datacenter" && this.kind !== "vm") {
      throw new ProxmoxUnsupportedError();
    }
    return (this.aliasesResource ??= new FirewallAliases(this.scope, [
      ...this.path,
      "aliases",
    ]));
  }
  /** Native IP sets exist at datacenter and VM scopes only, not invented for nodes or VNets. */
  get ipSets(): FirewallIPSets {
    if (this.kind !== "datacenter" && this.kind !== "vm") {
      throw new ProxmoxUnsupportedError();
    }
    return (this.setsResource ??= new FirewallIPSets(this.scope, [
      ...this.path,
      "ipset",
    ]));
  }
  /** Native reusable groups are shared datacenter resources, never tenant-isolated SDK objects. */
  get securityGroups(): FirewallSecurityGroups {
    if (this.kind !== "datacenter") {
      throw new ProxmoxUnsupportedError();
    }
    return (this.groupsResource ??= new FirewallSecurityGroups(this.scope));
  }
  /** Retains existing authenticated scope and a native resource path without requests.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly path: readonly string[] = ["cluster", "firewall"],
    private readonly kind: FirewallScope = "datacenter",
  ) {
    if (!["datacenter", "node", "vm", "vnet"].includes(kind)) {
      throwValidationError("parameters", "format");
    }
  }
  /** Lists native predefined macros on demand; macro selection never activates firewall rules. */
  async macros(options: ReadOptions = {}): Promise<FirewallMacro[]> {
    if (this.kind !== "datacenter") {
      throw new ProxmoxUnsupportedError();
    }
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get([...this.path, "macros"], options),
      firewallMacro,
    );
  }
  /** Reads native reference discovery, preserving scope-specific alias/IP-set evidence. */
  async references(
    options: ReadOptions = {},
  ): Promise<Readonly<Record<string, unknown>>[]> {
    if (this.kind !== "datacenter" && this.kind !== "vm") {
      throw new ProxmoxUnsupportedError();
    }
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get([...this.path, "refs"], options),
      responseObject,
    );
  }
}
