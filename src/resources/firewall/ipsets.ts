import { operationParameters } from "../qemu/requests.js";
import { writeNetwork, sdnWriteParameters } from "../sdn/requests.js";
import type { NetworkScope } from "../sdn/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
  optionalBoolean,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { FirewallWriteOptions } from "./types.js";
import {
  firewallName,
  firewallAddress,
  firewallComment,
} from "./validation.js";

/** Native IP-set entry with optional exclusion and digest metadata. */
export interface FirewallIPSetEntry {
  /** Native address/network or alias identity. */
  cidr: string;
  /** Explicit exclusion, if reported by the native backend. */
  nomatch?: boolean | undefined;
  /** One-line comment, when reported. */
  comment?: string | undefined;
  /** Native list digest, when reported. */
  digest?: string | undefined;
  /** Complete native fields. */
  raw: Readonly<Record<string, unknown>>;
}
/** Native IP-set metadata without creating a handle per discovered entry. */
export interface FirewallIPSetInfo {
  /** Native set name. */
  name: string;
  /** Optional native comment. */
  comment?: string | undefined;
  /** Native list digest. */
  digest?: string | undefined;
  /** Complete native fields. */
  raw: Readonly<Record<string, unknown>>;
}
/** Parses native set entries while preserving absent exclusion flags. */
function ipSetEntry(value: unknown): FirewallIPSetEntry {
  const data = responseObject(value);
  return {
    cidr: textField(data, "cidr"),
    nomatch: optionalBoolean(data, "nomatch"),
    comment: optionalText(data, "comment"),
    digest: optionalText(data, "digest"),
    raw: { ...data },
  };
}
/** Parses native set metadata and future fields. */
function ipSetInfo(value: unknown): FirewallIPSetInfo {
  const data = responseObject(value);
  return {
    name: textField(data, "name"),
    comment: optionalText(data, "comment"),
    digest: optionalText(data, "digest"),
    raw: { ...data },
  };
}
/** Native IP-set collection; available only at datacenter and guest scopes. */
export class FirewallIPSets {
  /** Retains scope-checked native parent path without discovery.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly path: readonly string[],
  ) {}
  /** Lists native sets; no independent SDK membership database exists. */
  async list(options: ReadOptions = {}): Promise<FirewallIPSetInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(this.path, options),
      ipSetInfo,
    );
  }
  /** Returns a lazy set handle, validating its native identifier. */
  get(name: string): FirewallIPSet {
    return new FirewallIPSet(this.scope, this.path, firewallName(name));
  }
  /** Explicitly creates a native set without adding entries, rules or enablement. */
  async create(
    config: {
      /** Set name. */ name: string;
      /** One-line comment. */ comment?: string;
    },
    options: ReadOptions = {},
  ): Promise<FirewallIPSet> {
    operationParameters(options, {});
    const fields = operationParameters(
      config,
      { name: "string", comment: "string" },
      false,
    );
    firewallName(config.name);
    if (config.comment !== undefined) {
      firewallComment(config.comment);
    }
    await writeNetwork(this.scope, "post", this.path, fields, options);
    return this.get(config.name);
  }
}
/** Native IP-set handle; all address additions/deletions are explicit. */
export class FirewallIPSet {
  /** Retains parent and validated name without network activity.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly path: readonly string[],
    /** Native IP-set name. */ public readonly name: string,
  ) {
    firewallName(name);
  }
  /** Lists existing IP/CIDR/alias entries and native digest evidence. */
  async list(options: ReadOptions = {}): Promise<FirewallIPSetEntry[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get([...this.path, this.name], options),
      ipSetEntry,
    );
  }
  /** Adds one explicit address/network/alias. Native creation exposes no entry digest guard. */
  async add(
    config: {
      /** Address, canonical CIDR or existing alias. */ cidr: string;
      /** Native exclusion. */ nomatch?: boolean;
      /** One-line comment. */ comment?: string;
    },
    options: ReadOptions = {},
  ): Promise<void> {
    operationParameters(options, {});
    const fields = operationParameters(
      config,
      { cidr: "string", nomatch: "boolean", comment: "string" },
      false,
    );
    firewallAddress(config.cidr, true);
    if (config.comment !== undefined) {
      firewallComment(config.comment);
    }
    await writeNetwork(
      this.scope,
      "post",
      [...this.path, this.name],
      fields,
      options,
    );
  }
  /** Reads an existing native entry; CIDR is one decoded path segment, encoded once by the transport. */
  async entry(
    cidr: string,
    options: ReadOptions = {},
  ): Promise<FirewallIPSetEntry> {
    operationParameters(options, {});
    firewallAddress(cidr, true);
    return ipSetEntry(
      await this.scope.raw.get([...this.path, this.name, cidr], options),
    );
  }
  /** Explicitly changes entry exclusion/comment with native digest protection. */
  async updateEntry(
    cidr: string,
    config: {
      /** Native exclusion. */ nomatch?: boolean;
      /** One-line comment. */ comment?: string;
    },
    options: Omit<FirewallWriteOptions, "delete"> = {},
  ): Promise<void> {
    operationParameters(options, { digest: "string" });
    firewallAddress(cidr, true);
    const fields = operationParameters(
      config,
      { nomatch: "boolean", comment: "string" },
      false,
    );
    if (config.comment !== undefined) {
      firewallComment(config.comment);
    }
    await writeNetwork(
      this.scope,
      "put",
      [...this.path, this.name, cidr],
      sdnWriteParameters(options, fields),
      options,
    );
  }
  /** Explicitly removes one native entry; does not remove its source alias or unrelated entries. */
  async remove(
    cidr: string,
    options: Omit<FirewallWriteOptions, "delete"> = {},
  ): Promise<void> {
    operationParameters(options, { digest: "string" });
    firewallAddress(cidr, true);
    await writeNetwork(
      this.scope,
      "delete",
      [...this.path, this.name, cidr],
      sdnWriteParameters(options),
      options,
    );
  }
  /** Updates set metadata or explicitly renames it via the verified collection POST semantics. */
  async update(
    config: {
      /** New name, omitted to retain current identity. */ name?: string;
      /** Explicit comment. */ comment?: string;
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
      config.name === undefined ? this.name : firewallName(config.name);
    if (config.comment !== undefined) {
      firewallComment(config.comment);
    }
    await writeNetwork(
      this.scope,
      "post",
      this.path,
      sdnWriteParameters(options, { ...fields, name, rename: this.name }),
      options,
    );
  }
  /** Deletes an empty set; force explicitly authorizes deleting its members. No automatic destructive cleanup. */
  async delete(
    options: ReadOptions & {
      /** Explicitly delete existing set members too. */ force?: boolean;
    } = {},
  ): Promise<void> {
    const parameters = operationParameters(options, { force: "boolean" });
    await writeNetwork(
      this.scope,
      "delete",
      [...this.path, this.name],
      parameters,
      options,
    );
  }
}
