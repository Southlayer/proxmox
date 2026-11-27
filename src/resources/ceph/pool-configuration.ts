import { operationParameters } from "../qemu/requests.js";
import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import type { CephPoolConfiguration, CephPoolSettings } from "./pool-types.js";
/** Restricts native pool identifiers without permitting API path or compound-property injection. */
export function cephPoolName(value: unknown): string {
  if (
    typeof value !== "string" ||
    !/^[a-zA-Z0-9_.-]{1,128}$/.test(value) ||
    value === "." ||
    value === ".."
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
/** Serializes verified EC options only; no custom erasure coding algorithm or protocol is implemented. */
function erasureParameters(config: unknown): string {
  const parameters = operationParameters(
    config,
    {
      dataChunks: "integer",
      codingChunks: "integer",
      failureDomain: "string",
      deviceClass: "string",
      profile: "string",
    },
    false,
  );
  if (
    typeof parameters.dataChunks !== "number" ||
    parameters.dataChunks < 2 ||
    typeof parameters.codingChunks !== "number" ||
    parameters.codingChunks < 1
  ) {
    throwValidationError("parameters", "range");
  }
  const fields = [`k=${parameters.dataChunks}`, `m=${parameters.codingChunks}`];
  for (const [field, native] of [
    ["failureDomain", "failure-domain"],
    ["deviceClass", "device-class"],
    ["profile", "profile"],
  ] as const) {
    if (parameters[field] !== undefined) {
      fields.push(`${native}=${cephPoolName(parameters[field])}`);
    }
  }
  return fields.join(",");
}
/** Validates native common pool scalar ranges without assuming existing remote defaults. */
function validatePoolFields(
  parameters: Record<string, string | number | boolean>,
  create: boolean,
): void {
  if (
    parameters.size !== undefined ||
    (create && parameters.minSize !== undefined)
  ) {
    if (
      typeof parameters.size !== "number" ||
      typeof parameters.minSize !== "number" ||
      parameters.size < 1 ||
      parameters.size > 7 ||
      parameters.minSize < 1 ||
      parameters.minSize > parameters.size
    ) {
      throwValidationError("parameters", "range");
    }
  }
  if (
    parameters.minSize !== undefined &&
    (Number(parameters.minSize) < 1 || Number(parameters.minSize) > 7)
  ) {
    throwValidationError("parameters", "range");
  }
  if (
    (parameters.pgNum !== undefined &&
      (Number(parameters.pgNum) < 1 || Number(parameters.pgNum) > 32768)) ||
    (parameters.pgNumMin !== undefined && Number(parameters.pgNumMin) > 32768)
  ) {
    throwValidationError("parameters", "range");
  }
  if (
    parameters.targetSize !== undefined &&
    (typeof parameters.targetSize !== "string" ||
      !/^\d+(?:\.\d+)?[KMGT]?$/.test(parameters.targetSize))
  ) {
    throwValidationError("parameters", "format");
  }
  if (parameters.crushRule !== undefined) {
    cephPoolName(parameters.crushRule);
  }
}
/** Serializes one verified native pool configuration; EC never implicitly registers Proxmox storage. */
export function poolParameters(
  config: CephPoolConfiguration | CephPoolSettings,
  create: boolean,
): Record<string, string | number | boolean> {
  requireRecord(config, "parameters");
  const { erasureCoding, ...scalar } = config;
  const rules = {
    size: "integer",
    minSize: "integer",
    pgNum: "integer",
    pgNumMin: "integer",
    crushRule: "string",
    application: ["rbd", "cephfs", "rgw"],
    pgAutoscaleMode: ["on", "off", "warn"],
    targetSize: "string",
    targetSizeRatio: "number",
  } as const;
  const parameters = operationParameters(
    scalar,
    create ? { ...rules, name: "string" } : rules,
    false,
  );
  if (create) {
    cephPoolName(parameters.name);
  } else if (erasureCoding !== undefined) {
    throwValidationError("parameters", "format");
  }
  validatePoolFields(parameters, create);
  const names: Readonly<Record<string, string>> = {
    minSize: "min_size",
    pgNum: "pg_num",
    pgNumMin: "pg_num_min",
    crushRule: "crush_rule",
    pgAutoscaleMode: "pg_autoscale_mode",
    targetSize: "target_size",
    targetSizeRatio: "target_size_ratio",
  };
  const result: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(parameters)) {
    result[names[key] ?? key] = value;
  }
  if (create) {
    result.add_storages = false;
    if (erasureCoding !== undefined) {
      result["erasure-coding"] = erasureParameters(erasureCoding);
    }
  }
  return result;
}
