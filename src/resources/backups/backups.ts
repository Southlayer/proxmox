import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { ReadOptions } from "../../shared/data.js";
import { validateNodeName, validateVmid } from "../../shared/data.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import { backupParameters } from "./parameters.js";
import type { BackupOptions, NodeBackupConfiguration } from "./types.js";
import { BackupJobs } from "./jobs.js";

/** Shared authenticated backup dependencies; no independent scheduler or transport. */
export interface BackupScope {
  /** Existing native API access. */ raw: RawApi;
  /** Existing client-local task handles. */ tasks: () => Tasks;
}
/** Native backup entry point, currently exposing cluster-wide scheduled jobs. */
export class Backups {
  private jobsResource?: BackupJobs;
  /** Lazy native scheduled jobs, distinct from running vzdump tasks. */
  get jobs(): BackupJobs {
    return (this.jobsResource ??= new BackupJobs(this.scope));
  }
  /** Retains inert client dependencies without listing jobs or creating timers.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: BackupScope) {}
}
/** Explicit node backup requests; no backup selection or pruning is inferred. */
export class NodeBackups {
  /** Creates an inert node backup resource.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: BackupScope,
    private readonly node: string,
  ) {
    validateNodeName(node);
  }
  /** Submits native vzdump once for an explicit selection.
   * @returns Native task, or null for the native OK/no-task response when no selected guest is local.
   * @throws {ProxmoxError} Local cancellation does not stop backup or undo native guest state transitions.
   */
  async create(
    config: NodeBackupConfiguration,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask | null> {
    operationParameters(options, {});
    const parameters = backupParameters(config, false, true);
    const value = await this.scope.raw.post(["nodes", this.node, "vzdump"], {
      parameters,
      ...options,
    });
    if (value === "OK") {
      return null;
    }
    return taskResponse(this.scope, value);
  }
}
/** Guest-specific backup convenience using the same native node vzdump operation. */
export class VMBackup {
  /** Creates an inert guest backup handle; node placement can stale after migration.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: BackupScope,
    private readonly node: string,
    private readonly vmid: number,
  ) {
    validateNodeName(node);
    validateVmid(vmid);
  }
  /** Explicitly backs up this guest; mode controls native stop/suspend behavior.
   * Pruning defaults off. Null means native no-task acceptance, not a completed or recoverable backup.
   */
  async create(
    config: BackupOptions,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask | null> {
    // Validate the original object before adding the fixed VM selection, including JavaScript callers.
    backupParameters(config, false, true, false);
    return new NodeBackups(this.scope, this.node).create(
      { ...config, vmids: [this.vmid] },
      options,
    );
  }
}
