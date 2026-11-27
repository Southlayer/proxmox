import { requireRecord } from "../../core/validation.js";
import { operationParameters } from "../qemu/requests.js";
import { storageIdentifier } from "../storage/validation.js";
import { validateVmid, validateNodeName } from "../../shared/data.js";
import { throwValidationError } from "../../errors.js";
import { serializeRetention, serializeBackupPerformance } from "./retention.js";
import type {
  BackupJobConfiguration,
  BackupJobUpdate,
  NodeBackupConfiguration,
} from "./types.js";

/** Native scalar field translations, shared between one-shot backups and schedules. */
const fieldNames: Readonly<Record<string, string>> = {
  compression: "compress",
  bandwidthKiB: "bwlimit",
  ioPriority: "ionice",
  zstdThreads: "zstd",
  pigzThreads: "pigz",
  pruneAfterBackup: "remove",
  notes: "notes-template",
  notificationMode: "notification-mode",
  stopWaitMinutes: "stopwait",
  lockWaitMinutes: "lockwait",
  repeatMissed: "repeat-missed",
};
/** Verified scalar backup fields; complex values are serialized separately. */
const backupRules = {
  storage: "string",
  mode: ["snapshot", "suspend", "stop"],
  compression: ["none", "gzip", "lzo", "zstd"],
  bandwidthKiB: "integer",
  ioPriority: "integer",
  zstdThreads: "integer",
  pigzThreads: "integer",
  pruneAfterBackup: "boolean",
  protected: "boolean",
  notes: "string",
  notificationMode: ["auto", "legacy-sendmail", "notification-system", "none"],
  stopWaitMinutes: "integer",
  lockWaitMinutes: "integer",
  all: "boolean",
  pool: "string",
} as const;
/** Native job fields, deliberately excluding deprecated scheduler aliases. */
const scheduledRules = {
  id: "string",
  schedule: "string",
  node: "string",
  enabled: "boolean",
  repeatMissed: "boolean",
  comment: "string",
} as const;

/** Validates bounded VM selection lists without coercing JavaScript numeric strings. */
function vmidList(value: unknown): string {
  if (!Array.isArray(value) || value.length < 1 || value.length > 10000) {
    throwValidationError("parameters", "format");
  }
  for (const vmid of value) {
    validateVmid(vmid);
  }
  return value.join(",");
}
/** Validates native job IDs without accepting path, list or control injection. */
export function backupJobIdentifier(value: unknown, create = false): string {
  if (
    typeof value !== "string" ||
    !/^[a-zA-Z0-9_][a-zA-Z0-9_:.-]{0,49}$/.test(value) ||
    value === "." ||
    value === ".." ||
    (create && !/^[a-zA-Z][a-zA-Z0-9_-]+$/.test(value))
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
/** Enforces explicit selection; no accidental backup-all is inferred from missing input. */
function selectionParameters(
  vmids: unknown,
  all: unknown,
  pool: unknown,
  exclude: unknown,
  required: boolean,
): Record<string, string> {
  const count =
    Number(vmids !== undefined) +
    Number(all === true) +
    Number(pool !== undefined);
  if (
    count > 1 ||
    (required && count !== 1) ||
    (exclude !== undefined && all !== true)
  ) {
    throwValidationError("parameters", "format");
  }
  const result: Record<string, string> = {};
  if (vmids !== undefined) {
    result.vmid = vmidList(vmids);
  }
  if (exclude !== undefined) {
    result.exclude = vmidList(exclude);
  }
  if (
    pool !== undefined &&
    (typeof pool !== "string" || !/^[a-zA-Z0-9_][a-zA-Z0-9_.-]*$/.test(pool))
  ) {
    throwValidationError("parameters", "format");
  }
  return result;
}
/** Validates/serializes native backup settings. Creation disables native pruning unless explicitly enabled. */
export function backupParameters(
  config: NodeBackupConfiguration | BackupJobConfiguration | BackupJobUpdate,
  scheduled: boolean,
  create: boolean,
  requireSelection = true,
): Record<string, string | number | boolean> {
  const settings = config;
  requireRecord(config, "parameters");
  const { retention, performance, vmids, exclude, ...scalar } = settings;
  const parameters = operationParameters(
    scalar,
    scheduled ? { ...backupRules, ...scheduledRules } : backupRules,
    false,
  );
  validateBackupFields(parameters, create);
  if (scheduled) {
    validateJobFields(parameters, create);
  }
  if (
    !scheduled &&
    !requireSelection &&
    (vmids !== undefined ||
      exclude !== undefined ||
      parameters.all !== undefined ||
      parameters.pool !== undefined)
  ) {
    throwValidationError("parameters", "format");
  }
  const selection = selectionParameters(
    vmids,
    parameters.all,
    parameters.pool,
    exclude,
    create && requireSelection,
  );
  const result: Record<string, string | number | boolean> = { ...selection };
  for (const [key, value] of Object.entries(parameters)) {
    result[fieldNames[key] ?? key] = value;
  }
  if (result.compress === "none") {
    result.compress = "0";
  }
  if (create && result.remove === undefined) {
    result.remove = false;
  }
  if (retention !== undefined) {
    result["prune-backups"] = serializeRetention(retention);
  }
  if (performance !== undefined) {
    result.performance = serializeBackupPerformance(performance);
  }
  return result;
}
/** Validates shared scalar bounds without inspecting or exposing backend responses. */
function validateBackupFields(
  parameters: Record<string, string | number | boolean>,
  create: boolean,
): void {
  if (create || parameters.storage !== undefined) {
    storageIdentifier(parameters.storage);
  }
  if (
    parameters.ioPriority !== undefined &&
    Number(parameters.ioPriority) > 8
  ) {
    throwValidationError("parameters", "range");
  }
  if (
    parameters.notes !== undefined &&
    (typeof parameters.notes !== "string" ||
      parameters.notes.length > 1024 ||
      /[\r\n\x00]/.test(parameters.notes))
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Validates calendar bounds and identity while leaving native calendar grammar to PVE. */
function validateJobFields(
  parameters: Record<string, string | number | boolean>,
  create: boolean,
): void {
  if (create) {
    backupJobIdentifier(parameters.id, true);
  } else if (parameters.id !== undefined) {
    throwValidationError("parameters", "format");
  }
  if (create || parameters.schedule !== undefined) {
    if (
      typeof parameters.schedule !== "string" ||
      !parameters.schedule.trim() ||
      parameters.schedule.length > 128 ||
      /[\x00-\x1f]/.test(parameters.schedule)
    ) {
      throwValidationError("parameters", "format");
    }
  }
  if (parameters.node !== undefined) {
    if (typeof parameters.node !== "string") {
      throwValidationError("parameters", "type");
    }
    validateNodeName(parameters.node);
  }
  if (
    typeof parameters.comment === "string" &&
    parameters.comment.length > 512
  ) {
    throwValidationError("parameters", "range");
  }
}
