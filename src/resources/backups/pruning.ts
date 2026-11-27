import { operationParameters, taskResponse } from "../qemu/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  numberField,
  optionalNumber,
  validateVmid,
} from "../../shared/data.js";
import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { StorageScope } from "../storage/requests.js";
import { storagePath } from "../storage/requests.js";
import type { BackupPruneOptions, BackupPruneEntry } from "./types.js";
import { serializeRetention } from "./retention.js";

/** Serializes native prune selectors and requires retention for destructive execution. */
function pruneParameters(
  options: BackupPruneOptions,
  destructive: boolean,
): Record<string, string | number | boolean> {
  const settings = options;
  requireRecord(options, "parameters");
  const { retention, ...scalar } = settings;
  const parameters = operationParameters(scalar, {
    vmid: "integer",
    type: ["qemu", "lxc"],
  });
  if (settings.vmid !== undefined) {
    validateVmid(settings.vmid);
  }
  if (retention !== undefined) {
    parameters["prune-backups"] = serializeRetention(retention);
  } else if (destructive) {
    throwValidationError("parameters", "required");
  }
  return parameters;
}
/** Validates one native prune decision, retaining unknown decision values as evidence. */
function parsePruneEntry(value: unknown): BackupPruneEntry {
  const data = responseObject(value);
  return {
    volumeId: textField(data, "volid"),
    mark: textField(data, "mark"),
    type: textField(data, "type"),
    createdAt: numberField(data, "ctime"),
    vmid: optionalNumber(data, "vmid"),
    raw: { ...data },
  };
}
/** Explicit native prune preview and destruction; never invoked by discovery or restore. */
export class StorageBackupPruning {
  /** Retains node/storage scope without reading or removing backups.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: StorageScope) {}
  /** Computes a native nonbinding preview; subsequent concurrent backup changes can alter deletion results. */
  async preview(options: BackupPruneOptions = {}): Promise<BackupPruneEntry[]> {
    const parameters = pruneParameters(options, false);
    return responseArray(
      await this.scope.raw.get(storagePath(this.scope, "prunebackups"), {
        parameters,
        ...(options.signal ? { signal: options.signal } : {}),
      }),
      parsePruneEntry,
    );
  }
  /** Irreversibly prunes native unprotected standard-named backups using explicitly supplied retention.
   * @returns Native prune task; no dry-run result or deletion set is cached or assumed.
   */
  async prune(options: BackupPruneOptions): Promise<ProxmoxTask> {
    const parameters = pruneParameters(options, true);
    return taskResponse(
      this.scope,
      await this.scope.raw.delete(storagePath(this.scope, "prunebackups"), {
        parameters,
        ...(options.signal ? { signal: options.signal } : {}),
      }),
    );
  }
}
