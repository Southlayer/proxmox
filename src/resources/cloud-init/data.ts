import { isRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import { boundedText, objectKeys, serializeNative } from "./native.js";
import type { CloudInitConfiguration } from "./types.js";
import type { NativeCloudInitConfig } from "./types.js";
import { commandDirectives } from "./scripts.js";

/** JSON-compatible cloud-config data; JSON serialization is a supported YAML subset, not a YAML parser. */
export type CloudConfigValue =
  | string
  | number
  | boolean
  | null
  | readonly CloudConfigValue[]
  | { readonly [key: string]: CloudConfigValue };
/** Plain JSON-compatible directive map. Unknown directives are an explicit native guest-data escape hatch. */
export type CloudConfigDocument = Readonly<Record<string, CloudConfigValue>>;
/** Limits structural work before serialization can allocate an oversized document. */
interface DataBudget {
  /** Remaining approximate UTF-8/content budget; final JSON size is also checked. */
  remaining: number;
  /** Total visited nodes, bounded independently of depth. */
  nodes: number;
}
/** Rejects executable/non-data values, cycles, prototype keys and excessive nesting before snapshotting. */
function validateData(
  value: unknown,
  ancestors: Set<object>,
  depth: number,
  budget: DataBudget,
): void {
  budget.remaining -= 16;
  budget.nodes++;
  if (depth > 16 || budget.remaining < 0 || budget.nodes > 8192) {
    throwValidationError("parameters", "range");
  }
  if (typeof value === "string") {
    budget.remaining -= Buffer.byteLength(value);
    if (budget.remaining < 0) {
      throwValidationError("parameters", "range");
    }
    boundedText(value);
    return;
  }
  if (
    value === null ||
    typeof value === "boolean" ||
    (typeof value === "number" && Number.isFinite(value))
  ) {
    return;
  }
  if (typeof value !== "object" || value === null || ancestors.has(value)) {
    throwValidationError("parameters", "type");
  }
  ancestors.add(value);
  if (Array.isArray(value)) {
    if (value.length > 4096) {
      throwValidationError("parameters", "range");
    }
    for (const item of value) {
      validateData(item, ancestors, depth + 1, budget);
    }
  } else {
    if (
      Object.getPrototypeOf(value) !== Object.prototype &&
      Object.getPrototypeOf(value) !== null
    ) {
      throwValidationError("parameters", "type");
    }
    for (const [key, child] of Object.entries(value)) {
      budget.remaining -= Buffer.byteLength(key);
      if (["__proto__", "constructor", "prototype"].includes(key)) {
        throwValidationError("parameters", "format");
      }
      if (child !== undefined) {
        validateData(child, ancestors, depth + 1, budget);
      }
    }
  }
  ancestors.delete(value);
}
/** Copies bounded JSON data, rejecting cycles and unsafe keys without returning native exception text. */
export function copyData<T>(value: T): T {
  try {
    validateData(value, new Set(), 0, { remaining: 256 * 1024, nodes: 0 });
    boundedText(JSON.stringify(value));
    return structuredClone(value);
  } catch {
    throwValidationError("parameters", "format");
  }
}
/** Validates and snapshots native/payload ownership; no parsing or merging of opaque YAML occurs. */
export function copyConfiguration(
  config: CloudInitConfiguration,
): CloudInitConfiguration {
  objectKeys(config, [
    "native",
    "cloudConfig",
    "commands",
    "userData",
    "networkData",
    "metaData",
    "vendorData",
  ]);
  serializeNative(config.native);
  if (
    config.cloudConfig !== undefined &&
    config.native.username !== undefined &&
    config.cloudConfig.user !== undefined &&
    config.cloudConfig.user !== config.native.username
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    config.cloudConfig !== undefined &&
    config.native.upgrade !== undefined &&
    config.cloudConfig.package_upgrade !== undefined &&
    config.cloudConfig.package_upgrade !== config.native.upgrade
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    config.networkData !== undefined &&
    (config.native.networks !== undefined ||
      config.native.dns !== undefined ||
      config.native.searchDomains !== undefined)
  ) {
    throwValidationError("parameters", "format");
  }
  if (config.commands !== undefined) {
    if (
      !Array.isArray(config.commands) ||
      config.commands.some((command) => !Array.isArray(command))
    ) {
      throwValidationError("parameters", "type");
    }
    commandDirectives(config.commands);
  }
  if (config.cloudConfig !== undefined && !isRecord(config.cloudConfig)) {
    throwValidationError("parameters", "type");
  }
  for (const key of [
    "userData",
    "networkData",
    "metaData",
    "vendorData",
  ] as const) {
    if (config[key] !== undefined) {
      boundedText(config[key]);
    }
  }
  if (
    config.userData !== undefined &&
    (config.cloudConfig !== undefined || config.commands !== undefined)
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    config.userData !== undefined &&
    (config.native.username !== undefined ||
      config.native.password !== undefined ||
      config.native.sshKeys !== undefined ||
      config.native.upgrade !== undefined)
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    (config.cloudConfig !== undefined || config.commands !== undefined) &&
    config.native.password !== undefined
  ) {
    throwValidationError("parameters", "format");
  }
  return copyData(config);
}
/** Merges native lists/maps with collision checks rather than overwriting preset identities/addressing. */
export function mergeNativeSettings(
  left: NativeCloudInitConfig,
  right: NativeCloudInitConfig,
): NativeCloudInitConfig {
  serializeNative(right);
  const merged: Record<string, unknown> = { ...left };
  for (const [key, value] of Object.entries(right)) {
    if (value === undefined) {
      continue;
    }
    const existing = merged[key];
    if (
      existing === undefined ||
      JSON.stringify(existing) === JSON.stringify(value)
    ) {
      merged[key] = value;
      continue;
    }
    if (
      ["sshKeys", "dns", "searchDomains"].includes(key) &&
      Array.isArray(existing) &&
      Array.isArray(value)
    ) {
      merged[key] = [...new Set([...existing, ...value])];
    } else if (
      (key === "networks" || key === "custom") &&
      isRecord(existing) &&
      isRecord(value)
    ) {
      const entries = { ...existing };
      for (const [name, entry] of Object.entries(value)) {
        if (
          entries[name] !== undefined &&
          JSON.stringify(entries[name]) !== JSON.stringify(entry)
        ) {
          throwValidationError("parameters", "format");
        }
        entries[name] = entry;
      }
      merged[key] = entries;
    } else {
      throwValidationError("parameters", "format");
    }
  }
  // serializeNative validates every accepted field and nested entry before this local snapshot is returned.
  serializeNative(merged);
  return copyData(merged);
}
/** Merges directive maps with explicit list policies; conflicting scalars/unknown directives are rejected. */
export function mergeDocuments(
  left: CloudConfigDocument,
  right: CloudConfigDocument,
): CloudConfigDocument {
  const result: Record<string, CloudConfigValue> = { ...copyData(left) };
  for (const [key, value] of Object.entries(copyData(right))) {
    const existing = result[key];
    if (
      existing === undefined ||
      JSON.stringify(existing) === JSON.stringify(value)
    ) {
      result[key] = value;
      continue;
    }
    if (
      ["packages", "ssh_authorized_keys"].includes(key) &&
      Array.isArray(existing) &&
      Array.isArray(value)
    ) {
      result[key] = [...new Set([...existing, ...value])];
    } else if (
      key === "runcmd" &&
      Array.isArray(existing) &&
      Array.isArray(value)
    ) {
      result[key] = [...existing, ...value];
    } else if (
      key === "write_files" &&
      Array.isArray(existing) &&
      Array.isArray(value)
    ) {
      result[key] = mergeNamedEntries(existing, value, "path");
    } else if (
      key === "users" &&
      Array.isArray(existing) &&
      Array.isArray(value)
    ) {
      result[key] = mergeNamedEntries(existing, value, "name");
    } else {
      throwValidationError("parameters", "format");
    }
  }
  return copyData(result);
}
/** Merges users/files by name/path, accepting exact duplicates but rejecting conflicting definitions. */
function mergeNamedEntries(
  left: CloudConfigValue[],
  right: CloudConfigValue[],
  key: string,
): CloudConfigValue[] {
  const result = [...left];
  for (const entry of right) {
    if (!isRecord(entry) || typeof entry[key] !== "string") {
      throwValidationError("parameters", "format");
    }
    const existing = result.find(
      (item) => isRecord(item) && item[key] === entry[key],
    );
    if (existing === undefined) {
      result.push(entry);
    } else if (JSON.stringify(existing) !== JSON.stringify(entry)) {
      throwValidationError("parameters", "format");
    }
  }
  return result;
}
/** Exports generated data as JSON-compatible YAML, safely escaping scalar bytes through JSON. */
export function generatedUserData(
  config: CloudInitConfiguration,
): string | undefined {
  copyConfiguration(config);
  if (config.userData !== undefined) {
    return config.userData;
  }
  if (config.cloudConfig === undefined && config.commands === undefined) {
    return undefined;
  }
  let data = copyData(config.cloudConfig ?? {});
  if (config.commands !== undefined) {
    data = mergeDocuments(data, commandDirectives(config.commands));
  }
  if (config.native.username !== undefined) {
    data = mergeDocuments(data, { user: config.native.username });
  }
  if (config.native.sshKeys !== undefined) {
    data = mergeDocuments(data, { ssh_authorized_keys: config.native.sshKeys });
  }
  if (config.native.upgrade !== undefined) {
    data = mergeDocuments(data, { package_upgrade: config.native.upgrade });
  }
  return boundedText(`#cloud-config\n${JSON.stringify(data, null, 2)}\n`);
}
