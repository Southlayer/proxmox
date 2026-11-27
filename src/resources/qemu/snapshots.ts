import { throwValidationError } from "../../errors.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
  optionalNumber,
  optionalBoolean,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { operationParameters, vmPath, submitTask } from "./requests.js";
import type { VmScope, NativeOptions } from "./requests.js";
import type { VMConfiguration } from "./types.js";
import { parseConfiguration } from "./configuration.js";

/** Native snapshot listing; current is a pseudo-entry, never a mutable snapshot handle. */
export interface VMSnapshotInfo {
  /** Snapshot name or current pseudo-entry. */
  name: string;
  /** Native description. */
  description?: string | undefined;
  /** Creation Unix timestamp in seconds, if available. */
  snaptime?: number | undefined;
  /** Parent in the native snapshot tree. */
  parent?: string | undefined;
  /** Whether RAM state is included. */
  vmstate?: boolean | undefined;
}
/** Explicit snapshot creation options; RAM inclusion consumes additional storage. */
export interface SnapshotCreateOptions extends NativeOptions {
  /** Save guest RAM as well as disk state. */
  vmstate?: boolean;
  /** Snapshot description. */
  description?: string;
}
/** Explicit rollback behavior; upstream always starts snapshots that include RAM. */
export interface SnapshotRollbackOptions extends NativeOptions {
  /** Start after rollback even without RAM state; default false. */
  start?: boolean;
}
/** Explicit deletion policy; force may discard config even when storage cleanup fails. */
export interface SnapshotDeleteOptions extends NativeOptions {
  /** Force config removal on storage snapshot failure; never enabled implicitly. */
  force?: boolean;
}
/** Parses a native snapshot listing without confusing the current pseudo-entry with a real snapshot. */
function parseSnapshot(value: unknown): VMSnapshotInfo {
  const data = responseObject(value);
  return {
    name: textField(data, "name"),
    description: optionalText(data, "description"),
    snaptime: optionalNumber(data, "snaptime"),
    parent: optionalText(data, "parent"),
    vmstate: optionalBoolean(data, "vmstate"),
  };
}
/** Validates native config IDs and rejects the reserved current pseudo-snapshot. */
function validateSnapshotName(name: string): void {
  if (
    typeof name !== "string" ||
    name.length > 40 ||
    !/^[a-z][a-z0-9_-]+$/i.test(name) ||
    name === "current"
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Inert snapshot collection, sharing normal API and task lifecycle. */
export class VMSnapshots {
  /** Creates a VM scope without listing or checking storage capabilities.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: VmScope) {}
  /** Lists native snapshot tree entries including the current pseudo-entry; requires VM.Audit. */
  async list(options: ReadOptions = {}): Promise<VMSnapshotInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(vmPath(this.scope, "snapshot"), options),
      parseSnapshot,
    );
  }
  /** Creates an inert real-snapshot handle; current is deliberately rejected. */
  get(name: string): VMSnapshot {
    validateSnapshotName(name);
    return new VMSnapshot(this.scope, name);
  }
  /** Creates a snapshot task; requires VM.Snapshot and storage snapshot support. */
  create(
    name: string,
    options: SnapshotCreateOptions = {},
  ): Promise<ProxmoxTask> {
    validateSnapshotName(name);
    return submitTask(
      this.scope,
      "POST",
      ["snapshot"],
      {
        ...operationParameters(options, {
          vmstate: "boolean",
          description: "string",
        }),
        snapname: name,
      },
      options,
    );
  }
}
/** Explicit snapshot reads, rollback and deletion. No implicit guest stop/restart workflow. */
export class VMSnapshot {
  /** Validates a real snapshot name without network requests.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: VmScope,
    /** Snapshot identifier. */ public readonly name: string,
  ) {
    validateSnapshotName(name);
  }
  /** Reads the saved VM configuration; requires VM.Audit, does not fetch current config. */
  async config(options: ReadOptions = {}): Promise<VMConfiguration> {
    operationParameters(options, {});
    return parseConfiguration(
      await this.scope.raw.get(
        vmPath(this.scope, "snapshot", this.name, "config"),
        options,
      ),
    );
  }
  /**
   * Rolls back disks/config and possibly RAM, replacing later guest state.
   * Snapshots with RAM start automatically upstream even if start=false.
   * Requires VM.Snapshot or VM.Snapshot.Rollback. Returns a native task.
   */
  rollback(options: SnapshotRollbackOptions = {}): Promise<ProxmoxTask> {
    return submitTask(
      this.scope,
      "POST",
      ["snapshot", this.name, "rollback"],
      operationParameters(options, { start: "boolean" }),
      options,
    );
  }
  /** Deletes this storage snapshot; force is opt-in and can leave storage artifacts. */
  delete(options: SnapshotDeleteOptions = {}): Promise<ProxmoxTask> {
    return submitTask(
      this.scope,
      "DELETE",
      ["snapshot", this.name],
      operationParameters(options, { force: "boolean" }),
      options,
    );
  }
}
