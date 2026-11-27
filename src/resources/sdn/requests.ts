import type { RawApi } from "../../core/client.js";
import type { Parameters } from "../../core/transport.js";
import type { Tasks } from "../../tasks/collection.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import { optionalText, responseObject, textField } from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";

/** Shared authenticated access and lazy task registry, with no separate transport/cache. */
export interface NetworkScope {
  /** Existing authenticated client access. */
  raw: RawApi;
  /** Existing task registry, resolved only for actual task responses. */
  tasks: () => Tasks;
}
/** Explicit native configuration view; desired is the default. */
export interface SDNReadOptions extends ReadOptions {
  /** Read applied configuration instead of desired configuration. */
  running?: boolean;
  /** Include native pending differences instead of a running-only view. */
  pending?: boolean;
}
/** Optional optimistic concurrency and explicit native property removal. */
export interface SDNWriteOptions extends ReadOptions {
  /** Native section digest; reads and writes are not an isolated transaction. */
  digest?: string;
  /** Native property names to remove; cannot overlap supplied properties. */
  delete?: string;
}
/** Native configuration identity with unknown fields retained. */
export interface SDNRecord {
  /** Native identifier. */
  id: string;
  /** Native type, absent when the endpoint does not report it. */
  type?: string | undefined;
  /** Section digest, when available. */
  digest?: string | undefined;
  /** Native pending lifecycle state, if reported. */
  state?: string | undefined;
  /** Complete native fields, potentially containing sensitive backend credentials. */
  raw: Readonly<Record<string, unknown>>;
}
/** Enforces native zone/VNet IDs or controller/backend IDs without path injection. */
export function sdnIdentifier(
  id: string,
  kind: "short" | "controller" | "ipam" = "short",
): string {
  let pattern = /^[a-z][a-z0-9]{1,7}$/i;
  if (kind === "controller") {
    pattern = /^[a-z][a-z0-9_-]{0,62}[a-z0-9]$/i;
  } else if (kind === "ipam") {
    pattern = /^[a-z][a-z0-9]+$/i;
  }
  if (typeof id !== "string" || !pattern.test(id) || id.length > 255) {
    throwValidationError("parameters", "format");
  }
  return id;
}
/** Encodes explicit desired/running/pending views and rejects contradictory requests. */
export function sdnReadParameters(options: SDNReadOptions): Parameters {
  const parameters = operationParameters(options, {
    running: "boolean",
    pending: "boolean",
  });
  if (options.running && options.pending) {
    throwValidationError("parameters", "format");
  }
  return parameters;
}
/** Validates digest/removal controls and prevents supplied/removal collisions. */
export function sdnWriteParameters(
  options: SDNWriteOptions,
  fields: Parameters = {},
): Parameters {
  const parameters = operationParameters(options, {
    digest: "string",
    delete: "string",
  });
  if (options.digest !== undefined && !/^[a-f0-9]{40}$/i.test(options.digest)) {
    throwValidationError("parameters", "format");
  }
  if (options.delete !== undefined) {
    for (const field of options.delete.split(",")) {
      if (
        !/^[a-z][a-z0-9-]*$/i.test(field) ||
        ["type", "zone", "vnet", "subnet", "controller", "ipam"].includes(
          field,
        ) ||
        Object.hasOwn(fields, field)
      ) {
        throwValidationError("parameters", "format");
      }
    }
  }
  return { ...fields, ...parameters };
}
/** Converts a native identity record without assuming missing defaults or stripping future fields. */
export function sdnRecord(value: unknown, identity: string): SDNRecord {
  const data = responseObject(value);
  return {
    id: textField(data, identity),
    type: optionalText(data, "type"),
    digest: optionalText(data, "digest"),
    state: optionalText(data, "state"),
    raw: { ...data },
  };
}
/** Submits one verified synchronous mutation; malformed responses retain unknown write outcome. */
export async function writeNetwork(
  scope: NetworkScope,
  method: "post" | "put" | "delete",
  path: readonly string[],
  parameters: Parameters,
  options: ReadOptions,
): Promise<void> {
  const value = await scope.raw[method](path, {
    ...(options.signal === undefined ? {} : { signal: options.signal }),
    parameters,
  });
  if (value !== null) {
    throw new ProxmoxResponseError(true);
  }
}
/** Builds only verified cluster SDN paths; caller identifiers must be validated first. */
export function sdnPath(...suffix: string[]): string[] {
  return ["cluster", "sdn", ...suffix];
}
