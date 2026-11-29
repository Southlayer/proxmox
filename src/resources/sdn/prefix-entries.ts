import { requireRecord } from "../../core/validation.js";
import type { RawApi, RawOptions } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import { validateSDNLockToken } from "./requests.js";
import { prefixPolicyEntry } from "./routing.js";
import type { PrefixPolicyEntry, RoutingWriteOptions } from "./routing.js";
/** Explicit partial update of an existing prefix-list sequence; omissions remain unmanaged. */
export interface PrefixEntryUpdate extends Partial<PrefixPolicyEntry> {
  /** Explicit optional fields to remove, never combined with supplied values. */
  delete?: readonly ("le" | "ge" | "seq")[];
}
/** Native sequence-specific prefix edits, separate from whole-list replacement. */
export class PrefixListEntries {
  /** Captures an already validated parent ID without I/O. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly id: string,
  ) {}
  /** Reads native entries with SDN.Audit on the parent list. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(this.path(), options),
      responseObject,
    );
  }
  /** Reads one native sequence without assuming a missing item is an empty list. */
  async info(
    seq: number,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    return responseObject(await this.raw.get(this.path(seq), options));
  }
  /** Creates an entry; this native POST has no digest parameter. */
  create(
    config: PrefixPolicyEntry,
    options: RoutingWriteOptions = {},
  ): Promise<void> {
    requireRecord(options as unknown, "parameters");
    if (options.digest !== undefined) {
      throwValidationError("parameters", "format");
    }
    prefixPolicyEntry(config);
    return this.write("post", this.path(), { ...config }, options);
  }
  /** Updates a sequence with optional native digest; prefix-relative constraints are checked upstream when the prefix is omitted. */
  configure(
    seq: number,
    config: PrefixEntryUpdate,
    options: RoutingWriteOptions = {},
  ): Promise<void> {
    requireRecord(config as unknown, "parameters");
    const { delete: remove, ...fields } = config;
    const values = operationParameters(
      fields,
      {
        action: ["permit", "deny"],
        prefix: "string",
        le: "integer",
        ge: "integer",
        seq: "integer",
      },
      false,
    );
    if (
      remove !== undefined &&
      (!Array.isArray(remove) ||
        remove.some(
          (key) =>
            !["le", "ge", "seq"].includes(key) || Object.hasOwn(fields, key),
        ))
    ) {
      throwValidationError("parameters", "format");
    }
    if (
      (config.le !== undefined && config.le > 128) ||
      (config.ge !== undefined && config.ge > 128)
    ) {
      throwValidationError("parameters", "range");
    }
    if (config.seq !== undefined) {
      this.path(config.seq);
    }
    return this.write(
      "put",
      this.path(seq),
      { ...values, ...(remove ? { delete: [...remove] } : {}) },
      options,
    );
  }
  /** Deletes one sequence with native reference checks; this endpoint has no digest parameter. */
  delete(seq: number, options: RoutingWriteOptions = {}): Promise<void> {
    requireRecord(options as unknown, "parameters");
    if (options.digest !== undefined) {
      throwValidationError("parameters", "format");
    }
    return this.write("delete", this.path(seq), {}, options);
  }
  /** Validates sequence bounds before constructing encoded native path segments. */
  private path(seq?: number): string[] {
    if (
      seq !== undefined &&
      (!Number.isSafeInteger(seq) || seq < 1 || seq > 4294967295)
    ) {
      throwValidationError("parameters", "range");
    }
    const path = ["cluster", "sdn", "prefix-lists", this.id, "entries"];
    if (seq !== undefined) {
      path.push(String(seq));
    }
    return path;
  }
  /** Submits one synchronous write; malformed acknowledgements retain unknown remote outcome. */
  private async write(
    method: "post" | "put" | "delete",
    path: string[],
    parameters: NonNullable<RawOptions["parameters"]>,
    options: RoutingWriteOptions,
  ): Promise<void> {
    requireRecord(options as unknown, "parameters");
    const { lockToken, ...rest } = options;
    const controls = operationParameters(rest, { digest: "string" });
    if (
      options.digest !== undefined &&
      !/^[a-f0-9]{40}$/i.test(options.digest)
    ) {
      throwValidationError("parameters", "format");
    }
    if (lockToken !== undefined) {
      validateSDNLockToken(lockToken);
      controls["lock-token"] = lockToken;
    }
    const value = await this.raw[method](path, {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: { ...parameters, ...controls },
    });
    if (value !== null) {
      throw new ProxmoxResponseError(true);
    }
  }
}
