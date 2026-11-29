/** Explicit configuration comparison and concurrency-protected planning. @module @southlayer/proxmox/declarative */
import { normalizeConfigurationValue } from "./normalization.js";
import { requireRecord } from "../../core/validation.js";

import {
  ProxmoxError,
  ProxmoxResponseError,
  throwValidationError,
} from "../../errors.js";
import type { ReadOptions } from "../../shared/data.js";
/** Validated scalar native configuration. */
export type NativeConfiguration = Readonly<
  Record<string, string | number | boolean>
>;
/** One managed property; omitted desired properties are never deleted. */
export interface ConfigurationChange {
  /** Native field identity. */ key: string;
  /** Explicit desired presence transition. */ kind:
    "added" | "modified" | "unchanged" | "removed";
  /** Original native value, potentially sensitive. */ observed?: unknown;
  /** Explicit desired value, potentially sensitive. */ desired?: unknown;
  /** Restart/hotplug depends on resource status/capabilities; never guessed. */ restart: "unknown";
  /** Option family for explicit operational review. */ category?:
    "storage" | "network" | "hardware" | "metadata";
  /** Native planning limitations, never fabricated hotplug guarantees. */ limitations?: readonly string[];
  /** Removing a configured field may disrupt the resource; no automatic destructive action is inferred. */ potentiallyDestructive?: boolean;
}
/** Immutable application-held plan. Read sensitive values only through explicit changes(). */
export class ConfigurationPlan {
  #desired: NativeConfiguration;
  #binding: object;
  #submitted = false;
  /** Defensive explicit removal list. */
  readonly remove: readonly string[];
  #changes: ConfigurationChange[];
  /** Pins identity, digest and timestamp to a validated request snapshot. @internal */
  constructor(
    /** Qualified resource path within one client. */ readonly identity: string,
    /** Native concurrency digest. */ readonly digest: string,
    /** Planning Unix milliseconds. */ readonly timestamp: number,
    binding: object,
    desired: NativeConfiguration,
    changes: ConfigurationChange[],
    remove: readonly string[],
  ) {
    this.remove = [...remove];
    this.#binding = binding;
    this.#desired = structuredClone(desired);
    this.#changes = structuredClone(changes);
    Object.freeze(this.remove);
    Object.freeze(this);
  }
  /** Checks client-local identity without exposing transport references. @internal */
  belongsTo(binding: object): boolean {
    return this.#binding === binding;
  }
  /** Reports whether this exact plan has been claimed for one native submission. */
  wasSubmitted(): boolean {
    return this.#submitted;
  }
  /** Prevents repeat submission, including after ambiguous write outcomes. @internal */
  claim(): void {
    if (this.#submitted) {
      throwValidationError("parameters", "format");
    }
    this.#submitted = true;
  }
  /** Returns a defensive sensitive request snapshot for explicit execution. */
  configuration(): NativeConfiguration {
    return structuredClone(this.#desired);
  }
  /** Returns managed-field drift evidence; caller controls sensitive output handling. */
  changes(): ConfigurationChange[] {
    return structuredClone(this.#changes);
  }
  /** Automatic JSON excludes configuration values and secrets. */
  toJSON() {
    return {
      identity: this.identity,
      timestamp: this.timestamp,
      changes: this.#changes.length,
    };
  }
}
/** Native equivalence for documented boolean/numeric fields only; compound order is left unchanged when semantics are unknown. */
function equivalent(
  key: string,
  observed: unknown,
  desired: string | number | boolean,
): boolean {
  if (typeof desired === "boolean") {
    return (
      observed === desired ||
      observed === Number(desired) ||
      observed === String(Number(desired))
    );
  }
  if (typeof desired === "number") {
    return (
      observed === desired ||
      (typeof observed === "string" &&
        observed.trim() !== "" &&
        Number(observed) === desired)
    );
  }
  return (
    normalizeConfigurationValue(key, observed) ===
    normalizeConfigurationValue(key, desired)
  );
}
/** Compares only managed properties and explicit safe removals; never interprets omission as deletion. */
export function diffConfiguration(
  observed: Readonly<Record<string, unknown>>,
  desired: NativeConfiguration,
  remove: readonly string[] = [],
): ConfigurationChange[] {
  requireRecord(observed, "parameters");
  requireRecord(desired, "parameters");
  if (!Array.isArray(remove)) {
    throwValidationError("parameters", "type");
  }
  for (const [key, value] of Object.entries(desired)) {
    if (
      !/^[a-z][a-z0-9_-]*$/i.test(key) ||
      ["digest", "delete", "revert", "force", "skiplock"].includes(key) ||
      !["string", "number", "boolean"].includes(typeof value) ||
      (typeof value === "number" && !Number.isFinite(value))
    ) {
      throwValidationError("parameters", "format");
    }
  }
  const changes: ConfigurationChange[] = [];
  for (const [key, value] of Object.entries(desired)) {
    let kind: ConfigurationChange["kind"] = "added";
    if (observed[key] !== undefined) {
      kind = equivalent(key, observed[key], value) ? "unchanged" : "modified";
    }
    changes.push({
      key,
      kind,
      ...(observed[key] === undefined
        ? {}
        : { observed: structuredClone(observed[key]) }),
      desired: value,
      restart: "unknown",
    });
  }
  for (const key of remove) {
    if (
      typeof key !== "string" ||
      !/^[a-z][a-z0-9_-]*$/i.test(key) ||
      Object.hasOwn(desired, key) ||
      /^(?:scsi|sata|ide|virtio|unused|efidisk|tpmstate|rootfs|mp)\d*$/.test(
        key,
      )
    ) {
      throwValidationError("parameters", "format");
    }
    changes.push({
      key,
      kind: observed[key] === undefined ? "unchanged" : "removed",
      ...(observed[key] === undefined
        ? {}
        : { observed: structuredClone(observed[key]) }),
      restart: "unknown",
    });
  }
  for (const change of changes) {
    if (
      /^(?:scsi|sata|ide|virtio|unused|efidisk|tpmstate|mp)\d+$/.test(
        change.key,
      ) ||
      change.key === "rootfs"
    ) {
      change.category = "storage";
      change.limitations = [
        "storage-backend-and-hotplug-conditional",
        "disk-size-compound-is-informational-use-explicit-resize-api",
      ];
    } else if (/^net\d+$/.test(change.key)) {
      change.category = "network";
      change.limitations = [
        "network-connectivity-impact",
        "hotplug-conditional",
      ];
    } else if (
      ["name", "hostname", "description", "tags"].includes(change.key)
    ) {
      change.category = "metadata";
    } else {
      change.category = "hardware";
      change.limitations = ["hotplug-and-restart-requirements-unknown"];
    }
    change.potentiallyDestructive =
      change.kind === "removed" ||
      (change.kind === "modified" && change.category === "storage");
  }
  return changes.sort((left, right) => {
    if (left.key < right.key) {
      return -1;
    }
    if (left.key > right.key) {
      return 1;
    }
    return 0;
  });
}
/** Builds a read-only plan requiring a real digest; no fallback to unprotected writes. */
export function configurationPlan(
  binding: object,
  identity: string,
  observed: Readonly<Record<string, unknown>>,
  desired: NativeConfiguration,
  remove: readonly string[] = [],
): ConfigurationPlan {
  if (
    typeof observed.digest !== "string" ||
    !/^[a-f0-9]{40}$/i.test(observed.digest)
  ) {
    throw new ProxmoxResponseError();
  }
  return new ConfigurationPlan(
    identity,
    observed.digest,
    Date.now(),
    binding,
    desired,
    diffConfiguration(observed, desired, remove),
    [...new Set(remove)],
  );
}
/** Checks identity and stale digest before dispatch; native digest closes the subsequent read/write race. */
export async function applyConfigurationPlan<T>(
  binding: object,
  identity: string,
  plan: ConfigurationPlan,
  read: (options: ReadOptions) => Promise<Readonly<Record<string, unknown>>>,
  write: (
    config: NativeConfiguration,
    digest: string,
    remove: readonly string[],
    options: ReadOptions,
  ) => Promise<T>,
  options: ReadOptions = {},
): Promise<T> {
  if (
    !(plan instanceof ConfigurationPlan) ||
    plan.identity !== identity ||
    !plan.belongsTo(binding)
  ) {
    throwValidationError("parameters", "format");
  }
  const observed = await read(options);
  if (observed.digest !== plan.digest) {
    throw new ProxmoxError("api", "Configuration plan is stale.", 409);
  }
  diffConfiguration(observed, plan.configuration(), plan.remove);
  plan.claim();
  return write(plan.configuration(), plan.digest, plan.remove, options);
}

export { normalizeConfigurationValue } from "./normalization.js";
export { projectPendingConfiguration } from "./views.js";
export type {
  ConfigurationPlanningOptions,
  PendingConfigurationValue,
} from "./views.js";

export { applyConfigurationDetailed } from "./application.js";
export type { ConfigurationApplication } from "./application.js";
