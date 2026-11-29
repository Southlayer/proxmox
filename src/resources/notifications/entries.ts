import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import type { Parameters } from "../../core/transport.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { requireRecord } from "../../core/validation.js";
import { operationParameters } from "../qemu/requests.js";
import type { OptionRule } from "../qemu/requests.js";
import { ProxmoxClosedError, throwValidationError } from "../../errors.js";
import type { NotificationUpdate } from "./types.js";
/** Sensitive native configuration: automatic logging/JSON never includes webhook or credential fields. */
export class NotificationConfiguration {
  #data: Record<string, unknown> | undefined;
  /** Defensively retains explicit native response data. @internal */
  constructor(data: Record<string, unknown>) {
    this.#data = structuredClone(data);
  }
  /** Returns a sensitive defensive snapshot only through explicit caller action. */
  configuration(): Readonly<Record<string, unknown>> {
    if (!this.#data) {
      throw new ProxmoxClosedError();
    }
    return structuredClone(this.#data);
  }
  /** Drops local references; does not revoke native endpoint credentials. */
  close(): void {
    this.#data = undefined;
  }
  /** Safe automatic JSON output. */
  toJSON() {
    return { sensitive: true };
  }
  /** Safe automatic Node.js object inspection. */
  [Symbol.for("nodejs.util.inspect.custom")]() {
    return this.toJSON();
  }
}
/** Verified endpoint schema; array properties use repeated form keys rather than comma joining. @internal */
export interface NotificationSchema {
  /** Scalar field validators. */ scalars: Readonly<Record<string, OptionRule>>;
  /** Native string-array fields. */ arrays: readonly string[];
  /** Required scalar fields when creating configuration. */ required?: readonly string[];
  /** Enforce matcher expression/legacy mutual exclusion. */ matcher?: boolean;
}
/** Native notification collection with schema-specific typed writes. */
export class NotificationEntries<Config extends object> {
  /** Saves API/schema references without I/O. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly path: readonly string[],
    private readonly schema: NotificationSchema,
  ) {}
  /** Lists sensitive configuration wrappers; requires native mapping audit permissions. */
  async list(options: ReadOptions = {}): Promise<NotificationConfiguration[]> {
    return responseArray(
      await this.raw.get(this.path, options),
      (value) => new NotificationConfiguration(responseObject(value)),
    );
  }
  /** Creates an inert configuration handle. */
  get(name: string): NotificationEntry<Config> {
    validateNotificationName(name);
    return new NotificationEntry(this.raw, [...this.path, name], this.schema);
  }
  /** Explicitly creates native endpoint/matcher configuration; does not send a test notification. */
  create(
    name: string,
    config: Config,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateNotificationName(name);
    return this.raw.post(this.path, {
      ...options,
      parameters: {
        ...notificationParameters(config, this.schema, true),
        name,
      },
    });
  }
}
/** Existing native endpoint/matcher with explicit remote mutations. */
export class NotificationEntry<Config extends object> {
  /** Captures a validated native path. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly path: readonly string[],
    private readonly schema: NotificationSchema,
  ) {}
  /** Reads sensitive native settings, hidden from automatic inspection. */
  async info(options: ReadOptions = {}): Promise<NotificationConfiguration> {
    return new NotificationConfiguration(
      responseObject(await this.raw.get(this.path, options)),
    );
  }
  /** Updates only supplied fields; deletion and digest controls are explicit. */
  configure(
    config: Partial<Config> & NotificationUpdate,
    options: ReadOptions = {},
  ): Promise<unknown> {
    return this.raw.put(this.path, {
      ...options,
      parameters: notificationParameters(config, this.schema, false),
    });
  }
  /** Deletes configuration, never external messages or monitoring history. */
  delete(options: ReadOptions = {}): Promise<unknown> {
    return this.raw.delete(this.path, options);
  }
}
/** Validates native pve-configid names without reflecting input in failures. */
export function validateNotificationName(name: string): void {
  if (typeof name !== "string" || !/^[a-z][a-z0-9_-]+$/i.test(name)) {
    throwValidationError("parameters", "format");
  }
}
/** Encodes one verified native webhook header/secret property string. */
export function notificationValue(name: string, value: string): string {
  if (
    typeof name !== "string" ||
    !name ||
    /[\s,=\x00-\x1f]/.test(name) ||
    typeof value !== "string"
  ) {
    throwValidationError("parameters", "format");
  }
  return `name=${name},value=${Buffer.from(value, "utf8").toString("base64")}`;
}
/** Validates and snapshots native properties before submitting one explicit write. */
function notificationParameters(
  config: unknown,
  schema: NotificationSchema,
  create: boolean,
): Parameters {
  requireRecord(config, "parameters");
  const scalars: Record<string, unknown> = {};
  const arrays: Record<string, readonly string[]> = {};
  for (const [key, value] of Object.entries(config)) {
    if (value === undefined) {
      continue;
    }
    if (schema.arrays.includes(key) || (!create && key === "delete")) {
      if (
        !Array.isArray(value) ||
        value.some((entry) => typeof entry !== "string")
      ) {
        throwValidationError("parameters", "type");
      }
      arrays[key] = [...value];
    } else {
      scalars[key] = value;
    }
  }
  const parameters = {
    ...operationParameters(
      scalars,
      { ...schema.scalars, ...(create ? {} : { digest: "string" }) },
      false,
    ),
    ...arrays,
  };
  if (create) {
    for (const key of schema.required ?? []) {
      if (typeof parameters[key] !== "string" || !parameters[key]) {
        throwValidationError("parameters", "required");
      }
    }
  }
  if (
    schema.matcher &&
    parameters.expression !== undefined &&
    [
      "match-field",
      "match-severity",
      "match-calendar",
      "mode",
      "invert-match",
    ].some((key) => parameters[key] !== undefined)
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    typeof parameters.digest === "string" &&
    !/^[a-f0-9]{40}$/i.test(parameters.digest)
  ) {
    throwValidationError("parameters", "format");
  }
  if (Array.isArray(parameters.delete)) {
    for (const key of parameters.delete) {
      if (
        typeof key !== "string" ||
        (!Object.hasOwn(schema.scalars, key) && !schema.arrays.includes(key)) ||
        Object.hasOwn(config, key)
      ) {
        throwValidationError("parameters", "format");
      }
    }
  }
  return parameters;
}
