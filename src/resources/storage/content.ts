import {
  responseArray,
  responseObject,
  textField,
  optionalText,
  optionalNumber,
  optionalBoolean,
  validateVmid,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { StorageVolume } from "./volume.js";
import {
  allocationFilename,
  storagePath,
  volumeIdentifier,
} from "./requests.js";
import type { StorageScope } from "./requests.js";
import type {
  StorageContentOptions,
  StorageVolumeInfo,
  VolumeAllocation,
} from "./node-types.js";

/** Validates native content metadata, preserving backend-specific evidence and missing values. */
function parseVolume(value: unknown): StorageVolumeInfo {
  const data = responseObject(value);
  return {
    volumeId: textField(data, "volid"),
    format: textField(data, "format"),
    vmid: optionalNumber(data, "vmid"),
    guestVolumeType: optionalText(data, "vtype"),
    sizeBytes: optionalNumber(data, "size"),
    approximateSizeBytes: optionalNumber(data, "approximate-size"),
    usedBytes: optionalNumber(data, "used"),
    createdAt: optionalNumber(data, "ctime"),
    notes: optionalText(data, "notes"),
    protected: optionalBoolean(data, "protected"),
    raw: { ...data },
  };
}
/** Native node-local content, not an SDK filesystem or orphan cleanup service. */
export class StorageContent {
  /** Retains an inert node/storage scope. */
  constructor(private readonly scope: StorageScope) {}
  /** Lists native content once; no fabricated pagination. Backup existence does not prove recoverability. */
  async list(
    options: StorageContentOptions = {},
  ): Promise<StorageVolumeInfo[]> {
    const parameters = operationParameters(options, {
      content: [
        "images",
        "rootdir",
        "iso",
        "vztmpl",
        "backup",
        "snippets",
        "import",
      ],
      vmid: "integer",
    });
    if (options.vmid !== undefined) {
      validateVmid(options.vmid);
    }
    return responseArray(
      await this.scope.raw.get(storagePath(this.scope, "content"), {
        parameters,
        ...(options.signal ? { signal: options.signal } : {}),
      }),
      parseVolume,
    );
  }
  /** Creates an inert volume handle; the qualified ID must belong to this storage. */
  get(volumeId: string): StorageVolume {
    return new StorageVolume(
      this.scope,
      volumeIdentifier(volumeId, this.scope.storage),
    );
  }
  /** Explicitly allocates an image and returns its native volume ID synchronously, never a fabricated task.
   * Size is integer KiB, M = MiB and G = GiB. No VM disk attachment occurs.
   */
  async allocate(
    config: VolumeAllocation,
    options: ReadOptions = {},
  ): Promise<string> {
    operationParameters(options, {});
    const parameters = operationParameters(
      config,
      {
        filename: "string",
        vmid: "integer",
        size: "string",
        format: ["raw", "qcow2", "vmdk", "subvol"],
      },
      false,
    );
    allocationFilename(parameters.filename);
    validateVmid(config.vmid);
    if (
      typeof parameters.size !== "string" ||
      !/^\d+[MG]?$/.test(parameters.size)
    ) {
      throwValidationError("parameters", "format");
    }
    const value = await this.scope.raw.post(
      storagePath(this.scope, "content"),
      { parameters, ...(options.signal ? { signal: options.signal } : {}) },
    );
    try {
      return volumeIdentifier(value, this.scope.storage);
    } catch {
      throw new ProxmoxResponseError(true);
    }
  }
}
