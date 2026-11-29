import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject, textField } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import type { UserConfig, TokenConfig } from "./types.js";
import { validateAccessId } from "./entries.js";

/** User update schema; password changes use the dedicated native endpoint. */
const USER_RULES = {
  enable: "boolean",
  expire: "integer",
  firstname: "string",
  lastname: "string",
  email: "string",
  comment: "string",
  groups: "string",
  keys: "string",
} as const;
/** One-time token secret container; automatic inspection/JSON exclude the secret. */
export class CreatedToken {
  #secret: string;
  /** Retains only validated creation evidence. @internal */
  constructor(
    /** Full user@realm!token identity. */ readonly id: string,
    secret: string,
    /** Native token metadata, excluding the secret. */ readonly info: Readonly<
      Record<string, unknown>
    >,
  ) {
    this.#secret = secret;
  }
  /** Explicit sensitive secret access; caller owns safe delivery and storage. */
  secret(): string {
    return this.#secret;
  }
  /** Drops local references; JavaScript cannot promise secure memory erasure. */
  close(): void {
    this.#secret = "";
  }
  /** Safe metadata-only serialization. */
  toJSON(): {
    /** Full token identifier. */
    id: string;
  } {
    return { id: this.id };
  }
}
/** Native per-user token administration. */
export class UserTokens {
  /** Stores user scope without a ticket request or secret cache. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly userid: string,
  ) {
    validateAccessId(userid);
  }
  /** Lists token metadata only, never existing secret values. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["access", "users", this.userid, "token"], options),
      responseObject,
    );
  }
  /** Creates a token once; privilege separation defaults true. No ACL is automatically assigned. */
  async create(
    id: string,
    config: TokenConfig = {},
    options: ReadOptions = {},
  ): Promise<CreatedToken> {
    validateAccessId(id);
    const value = await this.raw.post(
      ["access", "users", this.userid, "token", id],
      {
        ...options,
        parameters: {
          privsep: true,
          ...operationParameters(
            config,
            { expire: "integer", privsep: "boolean", comment: "string" },
            false,
          ),
        },
      },
    );
    try {
      const data = responseObject(value);
      return new CreatedToken(
        textField(data, "full-tokenid"),
        textField(data, "value"),
        Object.freeze({ ...responseObject(data.info) }),
      );
    } catch {
      throw new ProxmoxResponseError(true);
    }
  }
  /** Reads metadata for a known token ID. */
  async info(
    id: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    validateAccessId(id);
    return responseObject(
      await this.raw.get(
        ["access", "users", this.userid, "token", id],
        options,
      ),
    );
  }
  /** Changes expiry/separation/description; never rotates the secret implicitly. */
  configure(
    id: string,
    config: TokenConfig,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateAccessId(id);
    return this.raw.put(["access", "users", this.userid, "token", id], {
      ...options,
      parameters: operationParameters(
        config,
        { expire: "integer", privsep: "boolean", comment: "string" },
        false,
      ),
    });
  }
  /** Revokes a token explicitly. */
  delete(id: string, options: ReadOptions = {}): Promise<unknown> {
    validateAccessId(id);
    return this.raw.delete(
      ["access", "users", this.userid, "token", id],
      options,
    );
  }
}
/** Native user collection; membership is changed through explicit user configuration. */
export class Users {
  /** Retains shared authenticated access. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists ACL-visible users; no secrets are requested. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["access", "users"], options),
      responseObject,
    );
  }
  /** Reads user configuration. */
  async info(
    id: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    validateAccessId(id);
    return responseObject(await this.raw.get(["access", "users", id], options));
  }
  /** Returns inert per-user token access. */
  tokens(id: string): UserTokens {
    return new UserTokens(this.raw, id);
  }
  /** Creates a user with optional initial password; native realm and group permissions apply. */
  create(
    id: string,
    config: UserConfig & {
      /** Sensitive initial password; 8–64 characters. */ password?: string;
    },
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateAccessId(id);
    const parameters = operationParameters(
      config,
      { ...USER_RULES, password: "string" },
      false,
    );
    if (
      typeof parameters.password === "string" &&
      (parameters.password.length < 8 || parameters.password.length > 64)
    ) {
      throwValidationError("parameters", "range");
    }
    return this.raw.post(["access", "users"], {
      ...options,
      parameters: { ...parameters, userid: id },
    });
  }
  /** Updates membership and metadata; append=true adds groups rather than replacing them. */
  configure(
    id: string,
    config: UserConfig & {
      /** Append supplied groups; requires groups. */ append?: boolean;
    },
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateAccessId(id);
    const parameters = operationParameters(
      config,
      { ...USER_RULES, append: "boolean" },
      false,
    );
    if (parameters.append !== undefined && parameters.groups === undefined) {
      throwValidationError("parameters", "required");
    }
    return this.raw.put(["access", "users", id], { ...options, parameters });
  }
  /** Deletes a user explicitly; PAM OS accounts are governed by native realm semantics. */
  delete(id: string, options: ReadOptions = {}): Promise<unknown> {
    validateAccessId(id);
    return this.raw.delete(["access", "users", id], options);
  }
  /** Changes password through the native realm operation. API tokens cannot perform this operation upstream. */
  password(
    id: string,
    password: string,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateAccessId(id);
    if (
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 64
    ) {
      throwValidationError("parameters", "range");
    }
    return this.raw.put(["access", "password"], {
      ...options,
      parameters: { userid: id, password },
    });
  }
}
