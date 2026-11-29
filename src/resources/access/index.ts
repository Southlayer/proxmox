/** Explicit native access administration. @module @southlayer/proxmox/access */
import { RealmDefinitions } from "./realms.js";
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import { AccessEntries, validateAccessId } from "./entries.js";
import { Users } from "./users.js";
import type { GroupConfig, RoleConfig, ACLConfig } from "./types.js";
export { Users, UserTokens, CreatedToken } from "./users.js";
export { AccessEntries } from "./entries.js";
export type {
  UserConfig,
  GroupConfig,
  RoleConfig,
  TokenConfig,
  ACLConfig,
} from "./types.js";

/** Validates an absolute resource ACL path without changing its native resource identity. */
export function validateACLPath(path: string): void {
  if (
    typeof path !== "string" ||
    !path.startsWith("/") ||
    /[\x00-\x20?#\\]/.test(path) ||
    path.includes("//") ||
    path.split("/").some((segment) => segment === "." || segment === "..")
  ) {
    throwValidationError("path", "format");
  }
}
/** Native ACL assignments; never substitutes for application tenant authorization. */
export class ACLs {
  /** Saves shared access without reading permissions. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists assignments visible to the authenticated caller. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["access", "acl"], options),
      responseObject,
    );
  }
  /** Assigns roles explicitly; native privilege delegation and propagation restrictions remain authoritative. */
  configure(config: ACLConfig, options: ReadOptions = {}): Promise<unknown> {
    return this.write(config, false, options);
  }
  /** Removes the explicit native role/principal assignments using PUT with delete=1. */
  delete(config: ACLConfig, options: ReadOptions = {}): Promise<unknown> {
    return this.write(config, true, options);
  }
  /** Serializes the same schema for ACL additions/removals without implicit elevated grants. */
  private write(
    config: ACLConfig,
    remove: boolean,
    options: ReadOptions,
  ): Promise<unknown> {
    const parameters = operationParameters(
      config,
      {
        path: "string",
        roles: "string",
        users: "string",
        groups: "string",
        tokens: "string",
        propagate: "boolean",
      },
      false,
    );
    validateACLPath(config.path);
    if (
      !parameters.roles ||
      !(parameters.users || parameters.groups || parameters.tokens)
    ) {
      throwValidationError("parameters", "required");
    }
    return this.raw.put(["access", "acl"], {
      ...options,
      parameters: { ...parameters, delete: remove },
    });
  }
}
/** Native users/groups/roles/ACLs; construction never performs a request. */
export class Access {
  /** Native realm definition administration; existing realms() discovery remains compatible. */ readonly domains: RealmDefinitions;
  /** User and group-membership administration. */ readonly users: Users;
  /** Group definitions; membership is changed through users.configure. */ readonly groups: AccessEntries<GroupConfig>;
  /** Custom role definitions; native predefined role restrictions remain enforced. */ readonly roles: AccessEntries<
    RoleConfig,
    RoleConfig & {
      /** Append privilege names on update. */
      append?: boolean;
    }
  >;
  /** ACL assignment and removal. */ readonly acl: ACLs;
  /** Retains explicitly supplied authenticated access. @internal */
  constructor(private readonly raw: RawApi) {
    this.domains = new RealmDefinitions(raw);
    this.users = new Users(raw);
    this.groups = new AccessEntries(raw, "groups", "groupid", {
      comment: "string",
    });
    this.roles = new AccessEntries(
      raw,
      "roles",
      "roleid",
      {
        privs: "string",
        append: "boolean",
      },
      { privs: "string" },
    );
    this.acl = new ACLs(raw);
  }
  /** Reads effective permissions for the caller, user or full token identity; requires native audit privileges for others. */
  async permissions(
    config: {
      /** User or full token ID; omit for caller. */ userid?: string;
      /** Specific native ACL path; omit for full tree. */ path?: string;
    } = {},
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    const parameters = operationParameters(
      config,
      { userid: "string", path: "string" },
      false,
    );
    if (config.userid !== undefined) {
      validateAccessId(config.userid);
    }
    if (config.path !== undefined) {
      validateACLPath(config.path);
    }
    return responseObject(
      await this.raw.get(["access", "permissions"], { ...options, parameters }),
    );
  }
  /** Discovers native privilege names through the built-in Administrator role, whose upstream definition contains all privileges. */
  async privileges(options: ReadOptions = {}): Promise<string[]> {
    const data = await this.roles.info("Administrator", options);
    return Object.keys(data).sort();
  }
  /** Lists configured native realms without pretending interactive login is a password flow. */
  async realms(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["access", "domains"], options),
      responseObject,
    );
  }
}

export { RealmDefinitions } from "./realms.js";
export type {
  RealmConfig,
  RealmBase,
  DirectoryRealm,
  OpenIDRealm,
} from "./realms.js";
