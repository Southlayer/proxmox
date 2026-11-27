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
import {
  firewallName,
  firewallAddress,
  firewallComment,
} from "./validation.js";

/** Native reusable network alias; identities and shared references remain native. */
export interface FirewallAliasInfo {
  /** Alias name, normalized by native configuration where appropriate. */
  name: string;
  /** Native IP or network CIDR. */
  cidr: string;
  /** Administrative comment, if reported. */
  comment?: string | undefined;
  /** Native list digest, if included. */
  digest?: string | undefined;
  /** Complete native fields. */
  raw: Readonly<Record<string, unknown>>;
}
/** Parses aliases without filling absent list digests into individual GET responses. */
function aliasInfo(value: unknown): FirewallAliasInfo {
  const data = responseObject(value);
  return {
    name: textField(data, "name"),
    cidr: textField(data, "cidr"),
    comment: optionalText(data, "comment"),
    digest: optionalText(data, "digest"),
    raw: { ...data },
  };
}
/** Alias list and mutations, available only at datacenter and guest scopes. */
export class FirewallAliases {
  /** Retains an already scope-checked native collection path.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly path: readonly string[],
  ) {}
  /** Lists native aliases and optional list digests, with no fabricated pagination. */
  async list(options: ReadOptions = {}): Promise<FirewallAliasInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(this.path, options),
      aliasInfo,
    );
  }
  /** Returns an inert alias handle; native existence is checked only on request. */
  get(name: string): FirewallAlias {
    return new FirewallAlias(this.scope, [...this.path, firewallName(name)]);
  }
  /** Explicitly creates an alias without activating firewall rules or policies. */
  async create(
    config: {
      /** Native alias name. */ name: string;
      /** IP or canonical network CIDR. */ cidr: string;
      /** One-line comment. */ comment?: string;
    },
    options: ReadOptions = {},
  ): Promise<FirewallAlias> {
    operationParameters(options, {});
    const fields = operationParameters(
      config,
      { name: "string", cidr: "string", comment: "string" },
      false,
    );
    firewallName(config.name);
    firewallAddress(config.cidr);
    if (config.comment !== undefined) {
      firewallComment(config.comment);
    }
    await writeNetwork(this.scope, "post", this.path, fields, options);
    return this.get(config.name);
  }
}
/** Lazy native alias handle. Rename can affect shared native references and is always explicit. */
export class FirewallAlias {
  /** Retains a parent-validated identity without querying it.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly path: readonly string[],
  ) {}
  /** Reads native alias data; raw includes future fields. */
  async config(options: ReadOptions = {}): Promise<FirewallAliasInfo> {
    operationParameters(options, {});
    return aliasInfo(await this.scope.raw.get(this.path, options));
  }
  /** Updates explicit alias fields or renames it using native digest protection. */
  async update(
    config: {
      /** Replacement native address. */ cidr?: string;
      /** One-line comment. */ comment?: string;
      /** Explicit replacement name. */ rename?: string;
    },
    options: Omit<FirewallWriteOptions, "delete"> = {},
  ): Promise<void> {
    operationParameters(options, { digest: "string" });
    const fields = operationParameters(
      config,
      { cidr: "string", comment: "string", rename: "string" },
      false,
    );
    if (config.cidr !== undefined) {
      firewallAddress(config.cidr);
    }
    if (config.rename !== undefined) {
      firewallName(config.rename);
    }
    if (config.comment !== undefined) {
      firewallComment(config.comment);
    }
    await writeNetwork(
      this.scope,
      "put",
      this.path,
      sdnWriteParameters(options, fields),
      options,
    );
  }
  /** Explicitly deletes this alias; never performs automatic unrelated cleanup. */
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
