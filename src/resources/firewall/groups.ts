import { operationParameters } from "../qemu/requests.js";
import { writeNetwork, sdnWriteParameters } from "../sdn/requests.js";
import type { NetworkScope } from "../sdn/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { FirewallWriteOptions } from "./types.js";
import { firewallName, firewallComment } from "./validation.js";
import { FirewallRules } from "./rules.js";

/** Native shared datacenter security group metadata. */
export interface SecurityGroupInfo {
  /** Native shared group name. */
  name: string;
  /** One-line description, if reported. */
  comment?: string | undefined;
  /** Native group-list digest when reported. */
  digest?: string | undefined;
  /** All native fields. */
  raw: Readonly<Record<string, unknown>>;
}
/** Parses shared group metadata without inventing a per-group GET endpoint. */
function groupInfo(value: unknown): SecurityGroupInfo {
  const data = responseObject(value);
  return {
    name: textField(data, "group"),
    comment: optionalText(data, "comment"),
    digest: optionalText(data, "digest"),
    raw: { ...data },
  };
}
/** Shared security groups; applications are responsible for authorization and ownership. */
export class FirewallSecurityGroups {
  /** Retains datacenter scope without network activity.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: NetworkScope) {}
  /** Lists native shared groups and list digests, without per-rule discovery. */
  async list(options: ReadOptions = {}): Promise<SecurityGroupInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(["cluster", "firewall", "groups"], options),
      groupInfo,
    );
  }
  /** Creates a lazy group/rule handle; construction does not test existence. */
  get(name: string): FirewallSecurityGroup {
    return new FirewallSecurityGroup(this.scope, firewallName(name, true));
  }
  /** Explicitly creates a shared group and returns an inert handle without a second request. */
  async create(
    config: {
      /** Native shared name, 2–18 characters. */ name: string;
      /** One-line description. */ comment?: string;
    },
    options: ReadOptions = {},
  ): Promise<FirewallSecurityGroup> {
    operationParameters(options, {});
    const fields = operationParameters(
      config,
      { name: "string", comment: "string" },
      false,
    );
    const name = firewallName(config.name, true);
    if (config.comment !== undefined) {
      firewallComment(config.comment);
    }
    delete fields.name;
    await writeNetwork(
      this.scope,
      "post",
      ["cluster", "firewall", "groups"],
      { ...fields, group: name },
      options,
    );
    return this.get(name);
  }
}
/** Native shared security group; nested group references are not supported by native group rules. */
export class FirewallSecurityGroup {
  private rulesResource?: FirewallRules;
  /** Lazily exposes rules at the native group path, without an invented /rules suffix. */
  get rules(): FirewallRules {
    return (this.rulesResource ??= new FirewallRules(
      this.scope,
      ["cluster", "firewall", "groups", this.name],
      "group",
    ));
  }
  /** Validates identity without loading group metadata/rules.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    /** Shared group name. */ public readonly name: string,
  ) {
    firewallName(name, true);
  }
  /** Reads metadata from the native group list; there is no separate metadata GET endpoint. */
  async info(
    options: ReadOptions = {},
  ): Promise<SecurityGroupInfo | undefined> {
    return (await new FirewallSecurityGroups(this.scope).list(options)).find(
      (group) => group.name === this.name,
    );
  }
  /** Explicitly updates a description or renames shared references via native POST rename semantics. */
  async update(
    config: {
      /** Explicit new name; omission keeps current name. */ name?: string;
      /** Explicit replacement description. */ comment?: string;
    },
    options: Omit<FirewallWriteOptions, "delete"> = {},
  ): Promise<void> {
    operationParameters(options, { digest: "string" });
    const fields = operationParameters(
      config,
      { name: "string", comment: "string" },
      false,
    );
    const name =
      config.name === undefined ? this.name : firewallName(config.name, true);
    if (config.comment !== undefined) {
      firewallComment(config.comment);
    }
    delete fields.name;
    await writeNetwork(
      this.scope,
      "post",
      ["cluster", "firewall", "groups"],
      sdnWriteParameters(options, {
        ...fields,
        group: name,
        rename: this.name,
      }),
      options,
    );
  }
  /** Explicitly deletes a shared group; native reference checks apply and no digest is exposed. */
  async delete(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    await writeNetwork(
      this.scope,
      "delete",
      ["cluster", "firewall", "groups", this.name],
      {},
      options,
    );
  }
}
