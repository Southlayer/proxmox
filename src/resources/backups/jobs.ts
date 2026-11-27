import { requireRecord } from "../../core/validation.js";
import type { BackupScope } from "./backups.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
  optionalNumber,
  optionalBoolean,
} from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { backupJobIdentifier, backupParameters } from "./parameters.js";
import type {
  BackupJobConfiguration,
  BackupJobUpdate,
  BackupJobInfo,
  BackupJobWriteOptions,
} from "./types.js";

/** Validates job evidence without treating scheduling metadata as proof of execution. */
function parseBackupJob(value: unknown): BackupJobInfo {
  const data = responseObject(value);
  return {
    id: textField(data, "id"),
    schedule: optionalText(data, "schedule"),
    enabled: optionalBoolean(data, "enabled"),
    nextRun: optionalNumber(data, "next-run"),
    raw: { ...data },
  };
}
/** Requires native null acknowledgement without discarding unknown write outcomes. */
function requireBackupAcknowledgement(value: unknown): void {
  if (value !== null) {
    throw new ProxmoxResponseError(true);
  }
}
/** Cluster-native scheduled backups; no cron process or timers run inside the SDK. */
export class BackupJobs {
  /** Retains authenticated client dependencies without listing or scheduling work.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: BackupScope) {}
  /** Lists schedules and native next-run information; requires Sys.Audit on /. */
  async list(options: ReadOptions = {}): Promise<BackupJobInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(["cluster", "backup"], options),
      parseBackupJob,
    );
  }
  /** Creates an inert job handle, without asserting remote existence. */
  get(id: string): BackupJob {
    return new BackupJob(this.scope, backupJobIdentifier(id));
  }
  /** Explicitly creates a native schedule; pruning is off unless pruneAfterBackup:true.
   * @returns A lazy handle for the caller-supplied job ID after the native null acknowledgement.
   */
  async create(
    config: BackupJobConfiguration,
    options: ReadOptions = {},
  ): Promise<BackupJob> {
    operationParameters(options, {});
    const parameters = backupParameters(config, true, true);
    requireBackupAcknowledgement(
      await this.scope.raw.post(["cluster", "backup"], {
        parameters,
        ...options,
      }),
    );
    return this.get(backupJobIdentifier(parameters.id));
  }
}
/** One native cluster schedule. It is not a currently running backup task. */
export class BackupJob {
  /** Validates a job identity without reading or executing it.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: BackupScope,
    /** Native job ID. */ public readonly id: string,
  ) {
    backupJobIdentifier(id);
  }
  /** Reads native configuration; no configuration digest is exposed by this pinned API. */
  async config(options: ReadOptions = {}): Promise<BackupJobInfo> {
    operationParameters(options, {});
    return parseBackupJob(
      await this.scope.raw.get(["cluster", "backup", this.id], options),
    );
  }
  /** Explicitly changes a schedule or enabled flag; native concurrent updates require application coordination. */
  async update(
    config: BackupJobUpdate,
    options: BackupJobWriteOptions = {},
  ): Promise<void> {
    const settings = options;
    requireRecord(options, "parameters");
    const { delete: removed, ...read } = settings;
    operationParameters(read, {});
    const parameters = backupParameters(config, true, false, false);
    if (removed !== undefined) {
      if (
        !Array.isArray(removed) ||
        removed.length === 0 ||
        removed.length > 64 ||
        removed.some(
          (field) =>
            typeof field !== "string" ||
            !/^[a-z][a-z0-9_-]*$/.test(field) ||
            ["id", "delete", "digest"].includes(field) ||
            Object.hasOwn(parameters, field),
        )
      ) {
        throwValidationError("parameters", "format");
      }
      parameters.delete = removed.join(",");
    }
    requireBackupAcknowledgement(
      await this.scope.raw.put(["cluster", "backup", this.id], {
        parameters,
        ...read,
      }),
    );
  }
  /** Removes the native schedule only; never cancels tasks or deletes existing backups. */
  async delete(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    requireBackupAcknowledgement(
      await this.scope.raw.delete(["cluster", "backup", this.id], options),
    );
  }
}
