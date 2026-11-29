import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import type { OptionRule } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";

/** Rejects empty identifiers and separators; native realm/role validation remains authoritative. */
export function validateAccessId(id: string): void {
  if (
    typeof id !== "string" ||
    !id ||
    /[\s/,\x00-\x1f]/.test(id) ||
    id === "." ||
    id === ".."
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Shared collection mechanics for native groups and roles with endpoint-specific schemas. */
export class AccessEntries<
  Config extends object,
  Update extends object = Config,
> {
  /** Retains explicit native schema without listing entries. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly family: string,
    private readonly identifier: string,
    private readonly rules: Readonly<Record<string, OptionRule>>,
    private readonly createRules: Readonly<Record<string, OptionRule>> = rules,
  ) {}
  /** Lists ACL-visible native entries; no authorization-independent existence guarantee. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["access", this.family], options),
      responseObject,
    );
  }
  /** Reads one native entry; preserves unrecognized fields as unknown. */
  async info(
    id: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    validateAccessId(id);
    return responseObject(
      await this.raw.get(["access", this.family, id], options),
    );
  }
  /** Creates native configuration explicitly; never grants ACLs implicitly. */
  create(
    id: string,
    config: Config,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateAccessId(id);
    return this.raw.post(["access", this.family], {
      ...options,
      parameters: {
        ...operationParameters(config, this.createRules, false),
        [this.identifier]: id,
      },
    });
  }
  /** Replaces specified native fields; role append semantics must be selected explicitly. */
  configure(
    id: string,
    config: Update,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateAccessId(id);
    const parameters = operationParameters(config, this.rules, false);
    if (
      this.family === "roles" &&
      parameters.append !== undefined &&
      parameters.privs === undefined
    ) {
      throwValidationError("parameters", "required");
    }
    return this.raw.put(["access", this.family, id], {
      ...options,
      parameters,
    });
  }
  /** Deletes native configuration, subject to server permissions and in-use restrictions. */
  delete(id: string, options: ReadOptions = {}): Promise<unknown> {
    validateAccessId(id);
    return this.raw.delete(["access", this.family, id], options);
  }
}
