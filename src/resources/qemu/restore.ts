import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { ReadOptions } from "../../shared/data.js";
import { validateVmid, validateNodeName } from "../../shared/data.js";
import { throwValidationError } from "../../errors.js";
import { operationParameters, taskResponse } from "./requests.js";
import { volumeIdentifier } from "../storage/requests.js";
import { storageIdentifier } from "../storage/validation.js";

/** Explicit native QEMU restoration; no VM start, live restore or implicit overwrite. */
export interface RestoreVMConfiguration {
  /** Explicit target VMID; allocation races remain application-owned. */ vmid: number;
  /** Qualified backup storage volume ID, not a local SDK-host path or stdin. */ archive: string;
  /** Compatible target storage, if overriding the native restore placement. */ storage?: string;
  /** Explicitly allow overwriting an existing guest. Destructive; default false. */ overwrite?: boolean;
  /** Request native unique MAC/guest identity behavior. */ unique?: boolean;
  /** Optional native resource pool. */ pool?: string;
  /** Native I/O restore bandwidth limit, KiB/s; zero uses native unlimited semantics. */ bandwidthKiB?: number;
}
/** Submits a verified restore through the existing create/restore endpoint, preserving task semantics. */
export async function restoreVirtualMachine(
  raw: RawApi,
  tasks: () => Tasks,
  node: string,
  config: RestoreVMConfiguration,
  options: ReadOptions,
): Promise<ProxmoxTask> {
  validateNodeName(node);
  operationParameters(options, {});
  const parameters = operationParameters(
    config,
    {
      vmid: "integer",
      archive: "string",
      storage: "string",
      overwrite: "boolean",
      unique: "boolean",
      pool: "string",
      bandwidthKiB: "integer",
    },
    false,
  );
  validateVmid(config.vmid);
  const archive = volumeIdentifier(parameters.archive);
  if (
    archive.length > 255 ||
    !archive.slice(archive.indexOf(":") + 1).startsWith("backup/")
  ) {
    throwValidationError("parameters", "format");
  }
  if (parameters.storage !== undefined) {
    storageIdentifier(parameters.storage);
  }
  if (
    parameters.pool !== undefined &&
    (typeof parameters.pool !== "string" ||
      !/^[a-zA-Z0-9_][a-zA-Z0-9_.-]*$/.test(parameters.pool))
  ) {
    throwValidationError("parameters", "format");
  }
  parameters.force = parameters.overwrite ?? false;
  delete parameters.overwrite;
  if (parameters.bandwidthKiB !== undefined) {
    parameters.bwlimit = parameters.bandwidthKiB;
    delete parameters.bandwidthKiB;
  }
  parameters.start = false;
  parameters["live-restore"] = false;
  return taskResponse(
    { tasks },
    await raw.post(["nodes", node, "qemu"], { parameters, ...options }),
  );
}
