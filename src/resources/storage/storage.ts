import { Metrics } from "../metrics/index.js";
import { StorageBackupPruning } from "../backups/pruning.js";
import { requireRecord } from "../../core/validation.js";
import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseObject,
  responseArray,
  textField,
  optionalNumber,
  optionalBoolean,
  validateNodeName,
} from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { storageIdentifier, storageList } from "./validation.js";
import { StorageContent } from "./content.js";
import { storagePath } from "./requests.js";
import type { StorageScope } from "./requests.js";
import type { StorageStatus, NodeStorageListOptions } from "./node-types.js";

/** Parses backend evidence in native bytes, retaining unreported values as undefined. */
function parseStorageStatus(value: unknown, id?: string): StorageStatus {
  const data = responseObject(value);
  return {
    id: id ?? textField(data, "storage"),
    type: textField(data, "type"),
    content: textField(data, "content").split(","),
    enabled: optionalBoolean(data, "enabled"),
    active: optionalBoolean(data, "active"),
    shared: optionalBoolean(data, "shared"),
    totalBytes: optionalNumber(data, "total"),
    usedBytes: optionalNumber(data, "used"),
    availableBytes: optionalNumber(data, "avail"),
    raw: { ...data },
  };
}
/** Storage availability on one node, distinct from cluster-wide storage definitions. */
export class NodeStorages {
  /** Retains authenticated node scope without probing devices or mounting storage. */
  constructor(
    private readonly raw: RawApi,
    private readonly node: string,
    private readonly getTasks: () => Tasks,
  ) {
    validateNodeName(node);
  }
  /** Lists ACL-filtered backend availability once. Native capacity may describe thin logical space. */
  async list(options: NodeStorageListOptions = {}): Promise<StorageStatus[]> {
    const settings = options;
    requireRecord(options, "parameters");
    const { content, ...scalar } = settings;
    const parameters = operationParameters(scalar, {
      storage: "string",
      enabled: "boolean",
      target: "string",
      format: "boolean",
    });
    if (settings.storage !== undefined) {
      storageIdentifier(settings.storage);
    }
    if (settings.target !== undefined) {
      validateNodeName(settings.target);
    }
    if (content !== undefined) {
      parameters.content = storageList(content, "content");
    }
    return responseArray(
      await this.raw.get(["nodes", this.node, "storage"], {
        parameters,
        ...(settings.signal ? { signal: settings.signal } : {}),
      }),
      parseStorageStatus,
    );
  }
  /** Creates an inert node-local storage handle; no capacity query or activation occurs. */
  get(id: string): Storage {
    return new Storage({
      raw: this.raw,
      tasks: this.getTasks,
      node: this.node,
      storage: storageIdentifier(id),
    });
  }
}
/** Native storage access on a requesting node, sharing existing transport and task state. */
export class Storage {
  /** Explicit native historical data access; no collection starts on access. */
  get metrics(): Metrics {
    return new Metrics(this.scope.raw, [
      "nodes",
      this.scope.node,
      "storage",
      this.scope.storage,
    ]);
  }
  private pruningResource?: StorageBackupPruning;
  /** Lazy explicit backup retention preview/pruning. Discovery and restore never prune. */
  get pruning(): StorageBackupPruning {
    return (this.pruningResource ??= new StorageBackupPruning(this.scope));
  }

  private contentResource?: StorageContent;
  /** Lazy native content access; no scans or orphan cleanup are implicit. */
  get content(): StorageContent {
    return (this.contentResource ??= new StorageContent(this.scope));
  }
  /** Creates a local handle without network or filesystem access.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: StorageScope) {
    validateNodeName(scope.node);
    storageIdentifier(scope.storage);
  }
  /** Reads availability and native capacity bytes; does not certify physical free space or backup integrity. */
  async status(options: ReadOptions = {}): Promise<StorageStatus> {
    operationParameters(options, {});
    return parseStorageStatus(
      await this.scope.raw.get(storagePath(this.scope, "status"), options),
      this.scope.storage,
    );
  }
}
