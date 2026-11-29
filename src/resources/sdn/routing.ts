import { requireRecord } from "../../core/validation.js";
import { PrefixListEntries } from "./prefix-entries.js";
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { propertyString } from "../qemu/devices.js";
import { parseNetwork } from "../../shared/network.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { sdnReadParameters, validateSDNLockToken } from "./requests.js";
import type { SDNReadOptions } from "./requests.js";
/** Explicit native routing concurrency controls; apply remains separate. */
export interface RoutingWriteOptions extends ReadOptions {
  /** Native config digest where the endpoint supports it. */ digest?: string;
  /** Existing native SDN lock ownership token. */ lockToken?: string;
}
/** Native routing inventory views; verbose prefix lists expose entry metadata and the native digest. */
export interface RoutingReadOptions extends SDNReadOptions {
  /** Prefix lists only; route-map top-level inventory does not accept this parameter. */ verbose?: boolean;
}
/** Native prefix-list item, without inventing a route execution engine. */
export interface PrefixPolicyEntry {
  /** Permit or deny the prefix. */ action: "permit" | "deny";
  /** IPv4/IPv6 native prefix. */ prefix: string;
  /** Maximum matching prefix length. */ le?: number;
  /** Minimum matching prefix length. */ ge?: number;
  /** Native sequence, 1–4294967295. */ seq?: number;
}
/** Native route-map entry properties; compound rule semantics remain native. */
export interface RoutePolicyEntry {
  /** Native permit/deny action. */ action?: "permit" | "deny";
  /** Native key/value set compounds. */ set?: readonly string[];
  /** Native key/value match compounds. */ match?: readonly string[];
  /** Native exit-action compound. */ "exit-action"?: string;
  /** Explicit referenced native route map. */ call?: string;
  /** Explicit optional native fields to remove on update; never inferred from omission. */ delete?: readonly (
    "set" | "match" | "call" | "exit-action"
  )[];
}
/** Serializes a typed prefix item using the existing authoritative property-string serializer. */
export function prefixPolicyEntry(config: PrefixPolicyEntry): string {
  const values = operationParameters(
    config,
    {
      action: ["permit", "deny"],
      prefix: "string",
      le: "integer",
      ge: "integer",
      seq: "integer",
    },
    false,
  );
  const prefix = parseNetwork(config.prefix, false);
  const width = prefix.family === 4 ? 32 : 128;
  if (
    !config.action ||
    [config.le, config.ge].some(
      (value) =>
        value !== undefined && (value < prefix.prefix || value > width),
    ) ||
    (config.le !== undefined &&
      config.ge !== undefined &&
      config.ge > config.le) ||
    (config.seq !== undefined && (config.seq < 1 || config.seq > 4294967295))
  ) {
    throwValidationError("parameters", "range");
  }
  return propertyString(values);
}
/** Native ordered routing configuration with explicit synchronous writes. */
export class SDNRouting {
  /** Captures one native family, never reads/applies networking during construction. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly kind: "prefix-lists" | "route-maps",
  ) {}
  /** Lists desired/running/pending policy observations with raw native fields retained. */
  async list(
    options: RoutingReadOptions = {},
  ): Promise<Record<string, unknown>[]> {
    requireRecord(options as unknown, "parameters");
    if (
      this.kind === "route-maps" &&
      (options.pending !== undefined || options.verbose !== undefined)
    ) {
      throwValidationError("parameters", "format");
    }
    const { verbose, ...view } = options;
    const parameters = {
      ...sdnReadParameters(view),
      ...operationParameters(
        verbose === undefined ? {} : { verbose },
        { verbose: "boolean" },
        false,
      ),
    };
    return responseArray(
      await this.raw.get(["cluster", "sdn", this.kind], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters,
      }),
      responseObject,
    );
  }
  /** Reads all native route-map entries in one ACL-filtered desired/running/pending request. */
  async entries(
    options: SDNReadOptions = {},
  ): Promise<Record<string, unknown>[]> {
    if (this.kind !== "route-maps") {
      throwValidationError("parameters", "format");
    }
    const parameters = sdnReadParameters(options);
    return responseArray(
      await this.raw.get(["cluster", "sdn", "route-maps", "entries"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters,
      }),
      responseObject,
    );
  }
  /** Creates a native prefix-list definition; route maps are created through their entries instead. */
  createPrefixList(
    id: string,
    entries: readonly PrefixPolicyEntry[] = [],
    options: RoutingWriteOptions = {},
  ): Promise<void> {
    requireRecord(options as unknown, "parameters");
    routingId(id, false);
    if (this.kind !== "prefix-lists" || !Array.isArray(entries)) {
      throwValidationError("parameters", "format");
    }
    return this.write("post", ["cluster", "sdn", "prefix-lists"], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        id,
        entries: entries.map(prefixPolicyEntry),
        ...controls(options),
      },
    });
  }
  /** Creates an inert sequence-specific resource for a native prefix list. */
  prefixEntries(id: string): PrefixListEntries {
    routingId(id, false);
    if (this.kind !== "prefix-lists") {
      throwValidationError("parameters", "format");
    }
    return new PrefixListEntries(this.raw, id);
  }
  /** Reads a prefix list or native route-map entries; only route-map entries support running/pending views. */
  async info(
    id: string,
    options: SDNReadOptions = {},
  ): Promise<Record<string, unknown> | Record<string, unknown>[]> {
    requireRecord(options as unknown, "parameters");
    routingId(id, this.kind === "route-maps");
    if (this.kind === "route-maps") {
      return responseArray(
        await this.raw.get(["cluster", "sdn", "route-maps", "entries", id], {
          ...(options.signal ? { signal: options.signal } : {}),
          parameters: sdnReadParameters(options),
        }),
        responseObject,
      );
    }
    operationParameters(options, {});
    return responseObject(
      await this.raw.get(["cluster", "sdn", "prefix-lists", id], options),
    );
  }
  /** Reads one ordered native route-map entry in desired configuration. */
  async entryInfo(
    id: string,
    order: number,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    requireRecord(options as unknown, "parameters");
    routingId(id, true);
    sequence(order);
    if (this.kind !== "route-maps") {
      throwValidationError("parameters", "format");
    }
    operationParameters(options, {});
    return responseObject(
      await this.raw.get(
        ["cluster", "sdn", "route-maps", "entries", id, "entry", String(order)],
        options,
      ),
    );
  }
  /** Replaces explicit native prefix-list entries, guarded by optional digest/lock. */
  configurePrefixList(
    id: string,
    entries: readonly PrefixPolicyEntry[],
    options: RoutingWriteOptions = {},
  ): Promise<void> {
    requireRecord(options as unknown, "parameters");
    routingId(id, false);
    if (this.kind !== "prefix-lists" || !Array.isArray(entries)) {
      throwValidationError("parameters", "format");
    }
    return this.write("put", ["cluster", "sdn", "prefix-lists", id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...(entries.length
          ? { entries: entries.map(prefixPolicyEntry) }
          : { delete: ["entries"] }),
        ...controls(options),
      },
    });
  }
  /** Explicitly removes prefix-list configuration; native references/in-use checks remain authoritative. */
  deletePrefixList(
    id: string,
    options: RoutingWriteOptions = {},
  ): Promise<void> {
    requireRecord(options as unknown, "parameters");
    routingId(id, false);
    if (this.kind !== "prefix-lists" || options.digest !== undefined) {
      throwValidationError("parameters", "format");
    }
    return this.write("delete", ["cluster", "sdn", "prefix-lists", id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: controls(options),
    });
  }
  /** Creates an ordered native route-map entry, implicitly creating its native map when absent. */
  createEntry(
    id: string,
    order: number,
    config: RoutePolicyEntry,
    options: RoutingWriteOptions = {},
  ): Promise<void> {
    requireRecord(options as unknown, "parameters");
    routingId(id, true);
    sequence(order);
    requireRecord(config as unknown, "parameters");
    if (
      this.kind !== "route-maps" ||
      !config.action ||
      config.delete !== undefined
    ) {
      throwValidationError("parameters", "format");
    }
    return this.write("post", ["cluster", "sdn", "route-maps", "entries"], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        "route-map-id": id,
        order,
        ...routeParameters(config),
        ...controls(options),
      },
    });
  }
  /** Updates only supplied native route-map entry fields. */
  configureEntry(
    id: string,
    order: number,
    config: RoutePolicyEntry,
    options: RoutingWriteOptions = {},
  ): Promise<void> {
    requireRecord(options as unknown, "parameters");
    routingId(id, true);
    sequence(order);
    if (this.kind !== "route-maps") {
      throwValidationError("parameters", "format");
    }
    return this.write(
      "put",
      ["cluster", "sdn", "route-maps", "entries", id, "entry", String(order)],
      {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: { ...routeParameters(config), ...controls(options) },
      },
    );
  }
  /** Deletes one ordered native route-map entry; pinned endpoint has no digest parameter. */
  deleteEntry(
    id: string,
    order: number,
    options: RoutingWriteOptions = {},
  ): Promise<void> {
    requireRecord(options as unknown, "parameters");
    routingId(id, true);
    sequence(order);
    if (this.kind !== "route-maps" || options.digest !== undefined) {
      throwValidationError("parameters", "format");
    }
    return this.write(
      "delete",
      ["cluster", "sdn", "route-maps", "entries", id, "entry", String(order)],
      {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: controls(options),
      },
    );
  }
  /** Checks synchronous acknowledgements without exposing unexpected sensitive response bodies. */
  private async write(
    method: "post" | "put" | "delete",
    path: readonly string[],
    options: import("../../core/client.js").RawOptions,
  ): Promise<void> {
    const result = await this.raw[method](path, options);
    if (result !== null) {
      throw new ProxmoxResponseError(true);
    }
  }
}
/** Validates native policy names and rejects reserved built-in identifiers for mutation. */
export function routingId(id: string, map: boolean): void {
  if (
    typeof id !== "string" ||
    !/^[a-z0-9][a-z0-9_-]{0,30}[a-z0-9]?$/i.test(id) ||
    (map
      ? /^(pve_.*|MAP_VTEP_IN|MAP_VTEP_OUT|correct_src)$/.test(id)
      : /^(only_default|only_default_v6|loopbacks_ips)$/.test(id))
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Validates native ordered map entry bounds. */
function sequence(order: number): void {
  if (!Number.isSafeInteger(order) || order < 0 || order > 65535) {
    throwValidationError("parameters", "range");
  }
}
/** Validates explicit routing controls without automatically acquiring a lock. */
function controls(options: RoutingWriteOptions) {
  requireRecord(options as unknown, "parameters");
  const { lockToken, ...rest } = options;
  const values = operationParameters(rest, { digest: "string" });
  if (options.digest !== undefined && !/^[a-f0-9]{40}$/i.test(options.digest)) {
    throwValidationError("parameters", "format");
  }
  if (lockToken !== undefined) {
    validateSDNLockToken(lockToken);
    values["lock-token"] = lockToken;
  }
  return values;
}
/** Preserves native repeated arrays and rejects unknown native scalar parameters. */
function routeParameters(config: RoutePolicyEntry) {
  requireRecord(config as unknown, "parameters");
  const { set, match, delete: remove, ...scalars } = config;
  if (
    remove !== undefined &&
    (!Array.isArray(remove) ||
      remove.some(
        (key) =>
          !["set", "match", "call", "exit-action"].includes(key) ||
          Object.prototype.hasOwnProperty.call(config, key),
      ))
  ) {
    throwValidationError("parameters", "format");
  }
  for (const values of [set, match]) {
    if (
      values !== undefined &&
      (!Array.isArray(values) ||
        values.length === 0 ||
        values.some((value) => typeof value !== "string"))
    ) {
      throwValidationError("parameters", "type");
    }
  }
  return {
    ...operationParameters(
      scalars,
      { action: ["permit", "deny"], "exit-action": "string", call: "string" },
      false,
    ),
    ...(set ? { set: [...set] } : {}),
    ...(match ? { match: [...match] } : {}),
    ...(remove ? { delete: [...remove] } : {}),
  };
}
