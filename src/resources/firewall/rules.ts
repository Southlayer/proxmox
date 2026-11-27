import { operationParameters } from "../qemu/requests.js";
import { sdnWriteParameters, writeNetwork } from "../sdn/requests.js";
import type { NetworkScope } from "../sdn/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  numberField,
  optionalText,
  optionalBoolean,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { networkInteger } from "../../shared/network.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import type {
  FirewallScope,
  FirewallRuleInfo,
  FirewallRuleConfiguration,
  FirewallRuleUpdate,
  FirewallWriteOptions,
} from "./types.js";
import { firewallRuleParameters } from "./validation.js";

/** Validates positions without coercion; positions can change after concurrent mutations. */
function rulePosition(position: number): string {
  networkInteger(position, 0, 2147483647);
  return String(position);
}
/** Parses native rule identity and evidence without filling in missing policy defaults. */
function firewallRuleInfo(value: unknown): FirewallRuleInfo {
  const data = responseObject(value);
  const position = numberField(data, "pos");
  if (
    !Number.isSafeInteger(position) ||
    position < 0 ||
    position > 2147483647
  ) {
    throw new ProxmoxResponseError();
  }
  return {
    position,
    direction: textField(data, "type"),
    action: textField(data, "action"),
    enabled: optionalBoolean(data, "enable"),
    digest: optionalText(data, "digest"),
    protocol: optionalText(data, "proto"),
    source: optionalText(data, "source"),
    destination: optionalText(data, "dest"),
    raw: { ...data },
  };
}
/** Scope-aware firewall rules; no implicit activation, policy change or cluster SDN apply. */
export class FirewallRules {
  /** Retains native path and capabilities without reading or allocating rule handles.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly path: readonly string[],
    private readonly kind: FirewallScope,
  ) {}
  /** Lists native rule arrays including positions/digests; there is no native pagination. */
  async list(options: ReadOptions = {}): Promise<FirewallRuleInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(this.path, options),
      firewallRuleInfo,
    );
  }
  /** Creates an inert positional handle; concurrent insertion/reordering can stale it. */
  get(position: number): FirewallRule {
    return new FirewallRule(
      this.scope,
      [...this.path, rulePosition(position)],
      this.kind,
    );
  }
  /** Explicitly prepends a native rule; native omission leaves new rules disabled. No activation is automatic. */
  async create(
    config: FirewallRuleConfiguration,
    options: ReadOptions = {},
  ): Promise<void> {
    operationParameters(options, {});
    await writeNetwork(
      this.scope,
      "post",
      this.path,
      firewallRuleParameters(config, this.kind, true),
      options,
    );
  }
}
/** Positional native rule handle; digest protection is strongly recommended for every mutation. */
export class FirewallRule {
  /** Retains a validated parent-generated position without reading configuration.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly path: readonly string[],
    private readonly kind: FirewallScope,
  ) {}
  /** Reads native rule details and digest; does not infer rule effectiveness/backend support. */
  async config(options: ReadOptions = {}): Promise<FirewallRuleInfo> {
    operationParameters(options, {});
    return firewallRuleInfo(await this.scope.raw.get(this.path, options));
  }
  /** Explicitly changes match/action/enablement fields with optional native digest/removal controls. */
  async update(
    config: FirewallRuleUpdate,
    options: FirewallWriteOptions = {},
  ): Promise<void> {
    await writeNetwork(
      this.scope,
      "put",
      this.path,
      sdnWriteParameters(
        options,
        firewallRuleParameters(config, this.kind, false),
      ),
      options,
    );
  }
  /** Reorders only this rule. Native moveto ignores other fields, so the SDK does not combine updates. */
  async move(
    position: number,
    options: Omit<FirewallWriteOptions, "delete"> = {},
  ): Promise<void> {
    rulePosition(position);
    operationParameters(options, { digest: "string" });
    await writeNetwork(
      this.scope,
      "put",
      this.path,
      sdnWriteParameters(options, { moveto: position }),
      options,
    );
  }
  /** Explicitly deletes the current positional rule; use its digest to prevent concurrent misidentification. */
  async delete(
    options: Omit<FirewallWriteOptions, "delete"> = {},
  ): Promise<void> {
    operationParameters(options, { digest: "string" });
    await writeNetwork(
      this.scope,
      "delete",
      this.path,
      sdnWriteParameters(options),
      options,
    );
  }
}
/** Pure fluent rule composition with defensive snapshots; no I/O or implicit enablement. */
export class FirewallRuleBuilder {
  private definition: FirewallRuleUpdate = {};
  /** Starts a local configuration builder; no firewall is activated. */
  constructor() {}
  /** Copies an existing reusable definition without retaining caller-owned mutable state. */
  static from(config: FirewallRuleConfiguration): FirewallRuleBuilder {
    firewallRuleParameters(config, "datacenter", true);
    const builder = new FirewallRuleBuilder();
    builder.definition = { ...config };
    return builder;
  }
  /** Selects packet direction or an explicit security-group reference. */
  direction(direction: "in" | "out" | "forward" | "group"): this {
    this.definition.direction = direction;
    return this;
  }
  /** Selects the packet action or existing group name. */
  action(action: string): this {
    this.definition.action = action;
    return this;
  }
  /** Adds verified match fields; build validates the complete defensive snapshot. */
  match(config: Omit<FirewallRuleUpdate, "direction" | "action">): this {
    firewallRuleParameters(config, "datacenter", false);
    this.definition = { ...this.definition, ...config };
    return this;
  }
  /** Returns a validated independent definition; native resource methods validate scope-specific constraints. */
  build(): FirewallRuleConfiguration {
    firewallRuleParameters(this.definition, "datacenter", true);
    const { direction, action, ...match } = this.definition;
    if (direction === "group" && typeof action === "string") {
      return { ...match, direction, action };
    }
    if (
      (direction === "in" || direction === "out" || direction === "forward") &&
      (action === "ACCEPT" || action === "DROP" || action === "REJECT")
    ) {
      return { ...match, direction, action };
    }
    throwValidationError("parameters", "required");
  }
}
