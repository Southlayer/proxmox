import { throwValidationError } from "../../errors.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { validateDeviceKey } from "./configuration.js";
import {
  writeConfig,
  vacantSlotOptions,
  configControls,
} from "./config-write.js";
import { operationParameters, submitTask } from "./requests.js";
import type { VmScope } from "./requests.js";
import type { ConfigUpdateOptions } from "./types.js";
import type { DiskId, DiskDefinition } from "./device-types.js";
import type { StorageSize } from "./units.js";
import { storageBytes } from "./units.js";
import { propertyAtom, serializeDisk } from "./devices.js";

/** Existing attached/unused disk slots; unused entries can only be explicitly removed/moved. */
export type ManagedDiskId = DiskId | `unused${number}`;
/** Explicit resize mode. Native resize only extends volumes and does not grow guest filesystems. */
export interface ResizeDiskOptions {
  /** Positive size with explicit units. */
  size: StorageSize;
  /** grow adds to existing bytes; absolute asks upstream for a final size (never shrink). */
  mode: "grow" | "absolute";
}
/** Explicit disk storage move; the original is retained by default. */
export interface MoveDiskOptions extends ConfigUpdateOptions {
  /** Destination Proxmox storage ID. */
  storage: string;
  /** Explicitly delete the original volume after a successful copy. */
  delete?: boolean;
  /** Storage-dependent destination format. */
  format?: "raw" | "qcow2" | "vmdk";
  /** Bandwidth in KiB/s. */
  bwlimit?: number;
}
/** Remote import source, not an SDK host upload or filesystem read. */
export interface ImportDiskOptions {
  /** Destination storage ID. */
  storage: string;
  /** Existing remote volume ID or trusted absolute path on the PVE node. */
  source: string;
  /** Storage-dependent image format. */
  format?: "raw" | "qcow2" | "vmdk";
}
/** Explicit consent to volume destruction; detaching is a separate method. */
export interface RemoveDiskOptions extends ConfigUpdateOptions {
  /** Must be true; volume deletion is irreversible and never inferred. */
  destroy: true;
}
/** Inert VM disk collection; slot handles contain no remote state/cache. */
export class VMDisks {
  /** Creates a local scope without enumerating storage or guest devices.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: VmScope) {}
  /** Creates an attached or unused disk handle without I/O. */
  get(id: ManagedDiskId): VMDisk {
    return new VMDisk(this.scope, id);
  }
}
/** One VM disk slot. Operations reuse native config/task endpoints and never poll implicitly. */
export class VMDisk {
  /** Creates/validates an inert disk handle, including unused0–255.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: VmScope,
    /** Native disk slot name. */ public readonly id: ManagedDiskId,
  ) {
    if (typeof id === "string" && /^unused(?:0|[1-9]\d*)$/.test(id)) {
      if (Number(id.slice(6)) >= 256) {
        throwValidationError("parameters", "range");
      }
    } else {
      validateDeviceKey(id);
    }
  }
  /**
   * Attaches/allocates only in a vacant slot, using a read digest to prevent races.
   * @returns null or a native config task; no automatic reboot or destructive replacement.
   */
  async attach(
    config: DiskDefinition,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    const id = this.attachedId();
    const serialized = serializeDisk(id, config);
    const guarded = await vacantSlotOptions(this.scope, id, options);
    return writeConfig(this.scope, { [id]: serialized }, guarded);
  }
  /** Detaches an attached disk without force; upstream retains its volume as unused. */
  detach(options: ConfigUpdateOptions = {}): Promise<ProxmoxTask | null> {
    return writeConfig(this.scope, { delete: this.attachedId() }, options);
  }
  /** Explicitly destroys the disk volume using force-delete; never used by detach(). */
  remove(options: RemoveDiskOptions): Promise<ProxmoxTask | null> {
    const parameters = operationParameters(options, {
      destroy: "boolean",
      digest: "string",
    });
    if (parameters.destroy !== true) {
      throwValidationError("parameters", "required");
    }
    const { destroy, ...controls } = options;
    return writeConfig(this.scope, { delete: this.id, force: true }, controls);
  }
  /**
   * Extends volume size using native PUT /resize and returns its real UPID.
   * Upstream rejects shrinking. No partition or filesystem resizing is performed.
   * @param resize - Explicit additive or absolute capacity, with positive size units.
   * @param options - Digest guard and local request cancellation.
   * @returns Native resize task; local timeout/cancellation does not stop the remote resize.
   * @throws {ProxmoxError} For invalid input, permission/storage errors or unknown write outcome.
   */
  resize(
    resize: ResizeDiskOptions,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask> {
    const id = this.attachedId();
    operationParameters(resize, { size: "string", mode: ["grow", "absolute"] });
    const bytes = storageBytes(resize.size);
    let size = String(bytes);
    if (resize.mode === "grow") {
      size = `+${size}`;
    }
    if (resize.mode !== "grow" && resize.mode !== "absolute") {
      throwValidationError("parameters", "required");
    }
    return submitTask(
      this.scope,
      "PUT",
      ["resize"],
      { ...configControls(options), disk: id, size },
      options,
    );
  }
  /** Moves to explicit storage; delete=true alone authorizes deleting the source copy. */
  move(options: MoveDiskOptions): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, {
      storage: "string",
      delete: "boolean",
      format: ["raw", "qcow2", "vmdk"],
      bwlimit: "integer",
      digest: "string",
    });
    validateStorage(options.storage);
    const {
      storage,
      delete: deleteSource,
      format,
      bwlimit,
      ...controls
    } = options;
    configControls(controls);
    return submitTask(
      this.scope,
      "POST",
      ["move_disk"],
      { ...parameters, disk: this.id },
      options,
    );
  }
  /**
   * Imports from a remote PVE volume/path into a vacant slot via import-from.
   * Absolute paths are trusted deployment inputs; do not accept tenant-supplied paths.
   * No SDK-host file I/O/upload occurs. The source must not be modified during import.
   * @param source - Remote source volume/path and target storage/format.
   * @param options - Digest guard and local cancellation.
   * @returns null on synchronous completion, otherwise a native configuration task.
   * @throws {ProxmoxError} For occupied slots, missing digest, import rejection or unknown submission outcome.
   */
  async import(
    source: ImportDiskOptions,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    const id = this.attachedId();
    const values = operationParameters(source, {
      storage: "string",
      source: "string",
      format: ["raw", "qcow2", "vmdk"],
    });
    validateStorage(source.storage);
    const reference = propertyAtom(source.source);
    if (
      !reference.startsWith("/") &&
      !/^[a-z][a-z0-9_-]*:.+$/i.test(reference)
    ) {
      throwValidationError("parameters", "format");
    }
    let disk = `${source.storage}:0,import-from=${reference}`;
    if (typeof values.format === "string") {
      disk += `,format=${values.format}`;
    }
    const guarded = await vacantSlotOptions(this.scope, id, options);
    return writeConfig(this.scope, { [id]: disk }, guarded);
  }
  /** Narrows away unused slots for operations that require a guest-attached bus. */
  private attachedId(): DiskId {
    validateDeviceKey(this.id);
    // The same prefix/index validation excludes unused slots before this assertion.
    return this.id as DiskId;
  }
}
/** Validates a storage identifier without accepting compound delimiters or paths. */
function validateStorage(storage: unknown): void {
  if (typeof storage !== "string" || !/^[a-z][a-z0-9_-]*$/i.test(storage)) {
    throwValidationError("parameters", "format");
  }
}
