import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
/** Common native realm presentation and login defaults. */
export interface RealmBase {
  /** Select as native default login realm. */ default?: boolean;
  /** Description. */ comment?: string;
}
/** Verified LDAP/AD configuration subset; native escape hatch supports other plugin options. */
export interface DirectoryRealm extends RealmBase {
  /** LDAP or Active Directory native plugin. */ type: "ldap" | "ad";
  /** Trusted node-side server address. */ server1?: string;
  /** Optional fallback server. */ server2?: string;
  /** LDAP search base; required for LDAP creation. */ base_dn?: string;
  /** Username attribute; required for LDAP creation. */ user_attr?: string;
  /** AD domain; required for AD creation. */ domain?: string;
  /** Sensitive bind identity. */ bind_dn?: string;
  /** Sensitive bind password; stored remotely by PVE. */ password?: string;
  /** Node-side directory protocol; SDK creation default ldaps. */ mode?:
    "ldap" | "ldaps" | "ldap+starttls";
  /** Node-side remote TLS validation; SDK creation default true. */ verify?: boolean;
  /** Port override. */ port?: number;
  /** Trusted node-side CA directory path, not a local SDK path. */ capath?: string;
}
/** Verified OpenID realm configuration; interactive login is separate from SDK password authentication. */
export interface OpenIDRealm extends RealmBase {
  /** Native interactive OpenID plugin. */ type: "openid";
  /** Trusted HTTPS issuer URL. */ "issuer-url"?: string;
  /** Native client ID. */ "client-id"?: string;
  /** Sensitive client secret. */ "client-key"?: string;
  /** Explicit native user auto-creation, default native false. */ autocreate?: boolean;
}
/** Typed verified realm plugin subset. */
export type RealmConfig = DirectoryRealm | OpenIDRealm;
/** Native realm definition CRUD; no implicit synchronization or permission grants. */
export class RealmDefinitions {
  /** Retains inert authenticated access. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists native configured realms. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["access", "domains"], options),
      responseObject,
    );
  }
  /** Reads realm metadata; treat returned configuration as sensitive. */
  async info(
    realm: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    realmId(realm);
    return responseObject(
      await this.raw.get(["access", "domains", realm], options),
    );
  }
  /** Creates a verified plugin configuration; requires Realm.Allocate on /access/realm. */
  create(
    realm: string,
    config: RealmConfig,
    options: ReadOptions = {},
  ): Promise<unknown> {
    realmId(realm);
    const parameters = realmParameters(config);
    if (
      config.type === "ldap" &&
      (!parameters.server1 || !parameters.base_dn || !parameters.user_attr)
    ) {
      throwValidationError("parameters", "required");
    }
    if (config.type === "ad" && (!parameters.server1 || !parameters.domain)) {
      throwValidationError("parameters", "required");
    }
    if (
      config.type === "openid" &&
      (!parameters["issuer-url"] || !parameters["client-id"])
    ) {
      throwValidationError("parameters", "required");
    }
    if (config.type !== "openid") {
      parameters.mode ??= "ldaps";
      parameters.verify ??= true;
    }
    return this.raw.post(["access", "domains"], {
      ...options,
      parameters: { ...parameters, type: config.type, realm },
    });
  }
  /** Updates native plugin fields without changing plugin type or running a directory sync. */
  configure(
    realm: string,
    config: RealmConfig,
    options: ReadOptions & {
      /** Native configuration digest. */ digest?: string;
    } = {},
  ): Promise<unknown> {
    realmId(realm);
    return this.raw.put(["access", "domains", realm], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...realmParameters(config),
        ...operationParameters(options, { digest: "string" }),
      },
    });
  }
  /** Deletes a realm explicitly; built-in realm restrictions remain enforced upstream. */
  delete(realm: string, options: ReadOptions = {}): Promise<unknown> {
    realmId(realm);
    return this.raw.delete(["access", "domains", realm], options);
  }
}
/** Applies plugin-specific known native fields without passing the local discriminator on updates. */
function realmParameters(
  config: RealmConfig,
): Record<string, string | number | boolean> {
  const { type, ...fields } = config;
  operationParameters({ type }, { type: ["ldap", "ad", "openid"] }, false);
  if (type === "openid") {
    return operationParameters(
      fields,
      {
        default: "boolean",
        comment: "string",
        "issuer-url": "string",
        "client-id": "string",
        "client-key": "string",
        autocreate: "boolean",
      },
      false,
    );
  }
  if (type === "ldap" && config.domain !== undefined) {
    throwValidationError("parameters", "format");
  }
  return operationParameters(
    fields,
    {
      default: "boolean",
      comment: "string",
      server1: "string",
      server2: "string",
      base_dn: "string",
      user_attr: "string",
      domain: "string",
      bind_dn: "string",
      password: "string",
      mode: ["ldap", "ldaps", "ldap+starttls"],
      verify: "boolean",
      port: "integer",
      capath: "string",
    },
    false,
  );
}
/** Validates native realm identity before path construction. */
function realmId(id: string): void {
  if (typeof id !== "string" || !/^[A-Za-z][A-Za-z0-9._-]+$/.test(id)) {
    throwValidationError("parameters", "format");
  }
}
