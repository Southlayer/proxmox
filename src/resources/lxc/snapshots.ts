import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
  optionalNumber,
} from "../../shared/data.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
/** Native LXC snapshot tree entry, including read-only current pseudo-entry. */
export interface LXCSnapshotInfo {
  /** Native snapshot name. */ name: string;
  /** Description. */ description?: string | undefined;
  /** Creation Unix seconds. */ timestamp?: number | undefined;
  /** Native parent snapshot. */ parent?: string | undefined;
}
/** Native container disk/config snapshots; no QEMU RAM-state abstraction. */
export class LXCSnapshots {
  /** Retains inert authenticated container identity. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly path: readonly string[],
    private readonly tasks: () => Tasks,
  ) {}
  /** Lists native snapshot tree including current; requires VM.Audit. */
  async list(options: ReadOptions = {}): Promise<LXCSnapshotInfo[]> {
    return responseArray(
      await this.raw.get([...this.path, "snapshot"], options),
      (value) => {
        const data = responseObject(value);
        return {
          name: textField(data, "name"),
          description: optionalText(data, "description"),
          timestamp: optionalNumber(data, "snaptime"),
          parent: optionalText(data, "parent"),
        };
      },
    );
  }
  /** Creates a snapshot; backend support and VM.Snapshot privilege remain native requirements. */
  async create(
    name: string,
    options: ReadOptions & {
      /** Snapshot description. */ description?: string;
    } = {},
  ): Promise<ProxmoxTask> {
    snapshotName(name);
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.post([...this.path, "snapshot"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: {
          ...operationParameters(options, { description: "string" }),
          snapname: name,
        },
      }),
    );
  }
  /** Reads saved native configuration without rolling back. */
  async configuration(
    name: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    snapshotName(name);
    return responseObject(
      await this.raw.get([...this.path, "snapshot", name, "config"], options),
    );
  }
  /** Replaces container disk/config state; start after rollback is opt-in. */
  async rollback(
    name: string,
    options: ReadOptions & {
      /** Start after successful rollback; default false. */ start?: boolean;
    } = {},
  ): Promise<ProxmoxTask> {
    snapshotName(name);
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.post([...this.path, "snapshot", name, "rollback"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: operationParameters(options, { start: "boolean" }),
      }),
    );
  }
  /** Deletes a storage snapshot; force is explicit and can leave storage artifacts. */
  async delete(
    name: string,
    options: ReadOptions & {
      /** Remove config even if backend snapshot cleanup fails. */ force?: boolean;
    } = {},
  ): Promise<ProxmoxTask> {
    snapshotName(name);
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.delete([...this.path, "snapshot", name], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: operationParameters(options, { force: "boolean" }),
      }),
    );
  }
}
/** Rejects reserved pseudo/system snapshots and invalid native identifiers. */
function snapshotName(name: string): void {
  if (
    typeof name !== "string" ||
    name.length > 40 ||
    !/^[a-z][a-z0-9_-]+$/i.test(name) ||
    name === "current" ||
    name === "vzdump"
  ) {
    throwValidationError("parameters", "format");
  }
}
