import { operationParameters } from "../qemu/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalNumber,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { cephPath, cephTask } from "./requests.js";
import type { CephScope } from "./requests.js";
import { cephPoolName } from "./pool-configuration.js";

/** Native CephFS pool associations; no POSIX file API or mounting behavior is implied. */
export interface CephFilesystemInfo {
  /** Filesystem name. */ name: string;
  /** Native metadata pool name. */ metadataPool: string;
  /** Native metadata pool ID, if reported. */ metadataPoolId?:
    number | undefined;
  /** First native data pool name; dataPools is the complete set when available. */ dataPool: string;
  /** Complete native data pool names when reported by this schema. */ dataPools?:
    readonly string[] | undefined;
  /** Complete native data pool IDs when reported. */ dataPoolIds?:
    readonly number[] | undefined;
  /** Complete native mapping, including future fields. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Explicit filesystem creation; native code also creates named data/metadata pools and requires standby MDS. */
export interface CephFilesystemConfiguration {
  /** Explicit new filesystem identity. Native pools are name_data/name_metadata. */ name: string;
  /** Native data-pool PG count, 8–32768; native metadata count is one quarter. */ pgNum?: number;
}
/** Explicit filesystem destruction; pool and storage deletion remain separate opt-ins. */
export interface CephFilesystemDeleteOptions extends ReadOptions {
  /** Required acknowledgement of irreversible filesystem removal. */ destroy: true;
  /** Explicitly remove underlying metadata/data pools as part of the native operation; default false. */ removePools?: boolean;
  /** Explicitly remove native managed storage entries, subject to native disabled/reference checks; default false. */ removeStorageDefinitions?: boolean;
}
/** Validates optional native pool name/ID arrays without synthesizing them from a first-pool field. */
function poolNames(value: unknown): string[] {
  return responseArray(value, (item) => {
    if (typeof item !== "string") {
      throw new ProxmoxResponseError();
    }
    return item;
  });
}
/** Validates optional native pool IDs without coercing unknown future formats. */
function poolIds(value: unknown): number[] {
  return responseArray(value, (item) => {
    if (typeof item !== "number" || !Number.isSafeInteger(item) || item < 0) {
      throw new ProxmoxResponseError();
    }
    return item;
  });
}
/** Parses native filesystem associations while retaining unknown/unreported native fields. */
function parseFilesystem(value: unknown): CephFilesystemInfo {
  const data = responseObject(value);
  return {
    name: textField(data, "name"),
    metadataPool: textField(data, "metadata_pool"),
    metadataPoolId: optionalNumber(data, "metadata_pool_id"),
    dataPool: textField(data, "data_pool"),
    dataPools:
      data.data_pools === undefined ? undefined : poolNames(data.data_pools),
    dataPoolIds:
      data.data_pool_ids === undefined
        ? undefined
        : poolIds(data.data_pool_ids),
    raw: { ...data },
  };
}
/** Native filesystem collection; no distributed POSIX protocol, SDK mounting or independent pool architecture. */
export class CephFilesystems {
  /** Retains inert requesting-node/client scope.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: CephScope) {}
  /** Lists native filesystem/pool associations without checking guest mounts or metadata-server readiness. */
  async list(options: ReadOptions = {}): Promise<CephFilesystemInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(cephPath(this.scope, "fs"), options),
      parseFilesystem,
    );
  }
  /** Creates an inert filesystem handle without checking existence or creating pools. */
  get(name: string): CephFilesystem {
    return new CephFilesystem(this.scope, cephPoolName(name));
  }
  /** Explicitly creates native CephFS and its name_data/name_metadata pools; never registers Proxmox storage.
   * Native creation requires existing running/standby MDS and rejects preexisting backing pools.
   */
  async create(
    config: CephFilesystemConfiguration,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    operationParameters(options, {});
    const parameters = operationParameters(
      config,
      { name: "string", pgNum: "integer" },
      false,
    );
    const name = cephPoolName(parameters.name);
    delete parameters.name;
    if (parameters.pgNum !== undefined) {
      if (Number(parameters.pgNum) < 8 || Number(parameters.pgNum) > 32768) {
        throwValidationError("parameters", "range");
      }
      parameters.pg_num = parameters.pgNum;
      delete parameters.pgNum;
    }
    parameters["add-storage"] = false;
    return cephTask(this.scope, "post", ["fs", name], parameters, options);
  }
}
/** One native filesystem; no automatic mounting, pool destruction or storage cleanup. */
export class CephFilesystem {
  /** Validates the explicit identity without native discovery.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: CephScope,
    /** Native filesystem name. */ public readonly name: string,
  ) {
    cephPoolName(name);
  }
  /** Reads this filesystem's association entry through the native list, not an invented GET fs/{name} endpoint. */
  async info(
    options: ReadOptions = {},
  ): Promise<CephFilesystemInfo | undefined> {
    return (await new CephFilesystems(this.scope).list(options)).find(
      (filesystem) => filesystem.name === this.name,
    );
  }
  /** Explicitly destroys this filesystem; data-pool/storage cleanup requires independent boolean opt-ins.
   * @returns Native task; native disabled-storage/reference checks remain authoritative, never bypassed.
   */
  async delete(options: CephFilesystemDeleteOptions): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, {
      destroy: "boolean",
      removePools: "boolean",
      removeStorageDefinitions: "boolean",
    });
    if (parameters.destroy !== true) {
      throwValidationError("parameters", "required");
    }
    const native = {
      "remove-pools": parameters.removePools ?? false,
      "remove-storages": parameters.removeStorageDefinitions ?? false,
    };
    return cephTask(
      this.scope,
      "delete",
      ["fs", this.name],
      native,
      options.signal ? { signal: options.signal } : {},
    );
  }
}
