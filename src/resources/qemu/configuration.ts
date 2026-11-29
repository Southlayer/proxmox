import { applyConfigurationDetailed } from "../declarative/application.js";
import {
  readConfigurationView,
  planningOptions,
} from "../declarative/views.js";
import type { ConfigurationPlanningOptions } from "../declarative/views.js";
import {
  configurationPlan,
  diffConfiguration,
  applyConfigurationPlan,
} from "../declarative/index.js";
import { ConfigurationPlan } from "../declarative/index.js";
import { isRecord } from "../../core/validation.js";
import type { Parameters } from "../../core/transport.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import {
  responseObject,
  responseArray,
  textField,
  optionalText,
  optionalNumber,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type {
  VMConfig,
  VMConfiguration,
  PendingChange,
  ConfigUpdateOptions,
} from "./types.js";
import { operationParameters, vmPath } from "./requests.js";
import { writeConfig } from "./config-write.js";
import type { VmScope } from "./requests.js";
import type { ProxmoxTask } from "../../tasks/task.js";

/** Native typed scalar fields; unknown configuration belongs in the explicit native escape hatch. */
const CONFIG_RULES = {
  name: "string",
  description: "string",
  cores: "integer",
  sockets: "integer",
  cpu: "string",
  memory: "integer",
  balloon: "integer",
  numa: "boolean",
  bios: ["seabios", "ovmf"],
  machine: "string",
  boot: "string",
  agent: "string",
  tags: "string",
  startup: "string",
  onboot: "boolean",
  scsihw: [
    "lsi",
    "lsi53c810",
    "virtio-scsi-pci",
    "virtio-scsi-single",
    "megasas",
    "pvscsi",
  ],
} as const;
/** Validates dynamic disk/interface field bounds from the pinned schema. */
export function validateDeviceKey(key: string, network = false): void {
  if (typeof key !== "string") {
    throwValidationError("parameters", "type");
  }
  const match = /^(scsi|sata|ide|virtio|net)(\d+)$/.exec(key);
  const limits: Record<string, number> = {
    scsi: 31,
    sata: 6,
    ide: 4,
    virtio: 16,
    net: 32,
  };
  if (
    !match ||
    !match[1] ||
    !match[2] ||
    network !== (match[1] === "net") ||
    Number(match[2]) >= (limits[match[1]] ?? 0) ||
    String(Number(match[2])) !== match[2]
  ) {
    throwValidationError("parameters", "format");
  }
}
/**
 * Validates and snapshots native config without mutating the input.
 * @throws {ProxmoxValidationError} For invalid JavaScript values, ranges or native collisions.
 */
export function serializeConfig(
  config: VMConfig,
): Record<string, string | number | boolean> {
  if (!isRecord(config)) {
    throwValidationError("parameters", "type");
  }
  const { native, ...typed } = config;
  const rules: Record<
    string,
    "string" | "integer" | "boolean" | readonly string[]
  > = { ...CONFIG_RULES };
  for (const key of Object.keys(typed)) {
    if (/^(scsi|sata|ide|virtio|net)\d+$/.test(key)) {
      validateDeviceKey(key, key.startsWith("net"));
      rules[key] = "string";
    }
  }
  const result = operationParameters(typed, rules, false);
  validateConfigRanges(result);
  if (native !== undefined) {
    mergeNative(result, native);
  }
  return result;
}
/** Checks cross-field constraints and native minimums without inventing host capabilities. */
function validateConfigRanges(config: Parameters): void {
  for (const key of ["cores", "sockets"]) {
    if (typeof config[key] === "number" && config[key] < 1) {
      throwValidationError("parameters", "range");
    }
  }
  if (typeof config.memory === "number" && config.memory < 16) {
    throwValidationError("parameters", "range");
  }
  if (
    typeof config.balloon === "number" &&
    typeof config.memory === "number" &&
    config.balloon > config.memory
  ) {
    throwValidationError("parameters", "range");
  }
}
/** Merges explicitly unwrapped native fields, prohibiting control fields and duplicate ownership. */
function mergeNative(
  result: Record<string, string | number | boolean>,
  native: unknown,
): void {
  if (!isRecord(native)) {
    throwValidationError("parameters", "type");
  }
  for (const [key, value] of Object.entries(native)) {
    if (
      !/^[a-z][a-z0-9_-]*$/i.test(key) ||
      [
        "node",
        "vmid",
        "delete",
        "revert",
        "force",
        "digest",
        "background_delay",
        "archive",
        "start",
        "pool",
        "storage",
      ].includes(key) ||
      Object.hasOwn(result, key) ||
      Object.hasOwn(CONFIG_RULES, key) ||
      /^(scsi|sata|ide|virtio|net)\d+$/.test(key)
    ) {
      throwValidationError("parameters", "format");
    }
    if (
      (typeof value !== "string" &&
        typeof value !== "boolean" &&
        typeof value !== "number") ||
      (typeof value === "number" && !Number.isFinite(value))
    ) {
      throwValidationError("parameters", "type");
    }
    result[key] = value;
  }
}
export { parseConfiguration } from "./response.js";
import { parseConfiguration } from "./response.js";
/** Validates a pending entry; values intentionally remain unknown to accommodate native property types. */
function parsePending(value: unknown): PendingChange {
  const data = responseObject(value);
  const deletion = optionalNumber(data, "delete");
  if (deletion !== undefined && ![0, 1, 2].includes(deletion)) {
    throw new ProxmoxResponseError();
  }
  return {
    key: textField(data, "key"),
    value: data.value,
    pending: data.pending,
    delete: deletion,
  };
}
/** Creates a validated native comma-separated field list, never concatenating arbitrary user text. */
export function fieldList(fields: readonly string[]): string {
  if (
    !Array.isArray(fields) ||
    fields.length === 0 ||
    fields.some(
      (field) =>
        typeof field !== "string" || !/^[a-z][a-z0-9_-]*$/i.test(field),
    )
  ) {
    throwValidationError("parameters", "format");
  }
  return [...new Set(fields)].join(",");
}
/** Active/pending configuration access. Writes never restart a VM implicitly. */
export class VMConfigurationResource {
  /** Creates an inert config scope sharing the client's transport and task registry.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: VmScope) {}
  /** Compares managed desired fields against effective desired native configuration; omitted properties stay unmanaged. */
  async diff(config: VMConfig, options: ConfigurationPlanningOptions = {}) {
    planningOptions(options);
    const desired = serializeConfig(config);
    const remove = [...(options.remove ?? [])];
    diffConfiguration({}, desired, remove);
    const observed = await readConfigurationView(
      async (read) => (await this.get(read)).raw,
      async (read) => (await this.desired(read)).raw,
      (read) => this.pending(read),
      options,
    );
    return diffConfiguration(observed, desired, remove);
  }
  /** Creates a digest-protected plan for an explicit active/desired/pending comparison view. */
  async plan(config: VMConfig, options: ConfigurationPlanningOptions = {}) {
    planningOptions(options);
    const desired = serializeConfig(config);
    const remove = [...(options.remove ?? [])];
    diffConfiguration({}, desired, remove);
    const observed = await readConfigurationView(
      async (read) => (await this.get(read)).raw,
      async (read) => (await this.desired(read)).raw,
      (read) => this.pending(read),
      options,
    );
    return configurationPlan(
      this.scope.raw,
      JSON.stringify(vmPath(this.scope)),
      observed,
      desired,
      remove,
    );
  }
  /** Returns safe native submission/partial-outcome evidence without treating acknowledgements as convergence. */
  applyDetailed(plan: ConfigurationPlan, options: ReadOptions = {}) {
    return applyConfigurationDetailed(plan, () => this.apply(plan, options));
  }
  /** Re-observes managed drift after submission/failure; never retries, restarts or rolls back infrastructure. */
  async reconcile(plan: ConfigurationPlan, options: ReadOptions = {}) {
    if (
      !(plan instanceof ConfigurationPlan) ||
      !plan.belongsTo(this.scope.raw) ||
      plan.identity !== JSON.stringify(vmPath(this.scope))
    ) {
      throwValidationError("parameters", "format");
    }
    return diffConfiguration(
      (await this.desired(options)).raw,
      plan.configuration(),
      plan.remove,
    );
  }
  /** Verifies client/resource identity and current digest before one native write. Returned task/null keeps existing native semantics. */
  apply(plan: ConfigurationPlan, options: ReadOptions = {}) {
    return applyConfigurationPlan(
      this.scope.raw,
      JSON.stringify(vmPath(this.scope)),
      plan,
      async (readOptions) => (await this.desired(readOptions)).raw,
      (config, digest, remove, writeOptions) =>
        writeConfig(
          this.scope,
          {
            ...config,
            ...(remove.length ? { delete: fieldList(remove) } : {}),
          },
          { ...writeOptions, digest },
        ),
      options,
    );
  }
  /** Reads active values explicitly using current=1; pending values are excluded. */
  async get(options: ReadOptions = {}): Promise<VMConfiguration> {
    operationParameters(options, {});
    return parseConfiguration(
      await this.scope.raw.get(vmPath(this.scope, "config"), {
        ...options,
        parameters: { current: true },
      }),
    );
  }
  /** Reads the effective desired config (native default includes pending values). */
  async desired(options: ReadOptions = {}): Promise<VMConfiguration> {
    operationParameters(options, {});
    return parseConfiguration(
      await this.scope.raw.get(vmPath(this.scope, "config"), options),
    );
  }
  /** Reads both active and pending fields, preserving pending deletion flags and absent values. */
  async pending(options: ReadOptions = {}): Promise<PendingChange[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(vmPath(this.scope, "pending"), options),
      parsePending,
    );
  }
  /**
   * Applies configuration once via the native asynchronous API. May hotplug/allocate storage.
   * @param config - Typed native fields or builder snapshot; no automatic remote merge.
   * @param options - Expected configuration digest and local cancellation signal.
   * @returns null for synchronous completion, otherwise a shared task handle; no reboot is performed.
   * @throws {ProxmoxError} For validation, permission, digest conflict or unknown submitted outcome.
   */
  update(
    config: VMConfig,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    return writeConfig(this.scope, serializeConfig(config), options);
  }
  /** Reverts only named pending fields; does not restore an arbitrary prior active configuration. */
  revert(
    fields: readonly string[],
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    return writeConfig(this.scope, { revert: fieldList(fields) }, options);
  }
  /**
   * Removes named configuration fields; disk removal should use the explicit disk API.
   * Disk fields are rejected here because removing unused disks can destroy volumes.
   */
  remove(
    fields: readonly string[],
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    const list = fieldList(fields);
    if (
      fields.some((field) =>
        /^(scsi|sata|ide|virtio|unused|efidisk|tpmstate)\d+$/.test(field),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    return writeConfig(this.scope, { delete: list }, options);
  }
}
