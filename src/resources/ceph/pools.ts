import { operationParameters } from "../qemu/requests.js";
import { responseArray } from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { ProxmoxUnsupportedError, throwValidationError } from "../../errors.js";
import { cephPath, cephTask } from "./requests.js";
import type { CephScope } from "./requests.js";
import { cephPoolName, poolParameters } from "./pool-configuration.js";
import { parsePoolInfo } from "./pool-status.js";
import type {
  CephPoolConfiguration,
  CephPoolSettings,
  CephPoolInfo,
  CephPoolUpdateOptions,
  CephPoolDeleteOptions,
} from "./pool-types.js";

/** Native Ceph pools, separate from Proxmox storage definitions and guest disks. */
export class CephPools {
  /** Retains inert client/node scope without querying or creating distributed storage.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: CephScope) {}
  /** Lists native pool settings/usage; no resource object is allocated per pool. */
  async list(options: ReadOptions = {}): Promise<CephPoolInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(cephPath(this.scope, "pool"), options),
      (value) => parsePoolInfo(value, true),
    );
  }
  /** Creates an inert pool handle, without checking existence or usable capacity. */
  get(name: string): CephPool {
    return new CephPool(this.scope, cephPoolName(name));
  }
  /** Explicitly creates a replicated or native RBD EC data/metadata pair; storage registration stays separate.
   * Native EC may create an EC profile. No SDK replication engine or implicit Proxmox storage definition exists.
   */
  async create(
    config: CephPoolConfiguration,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    operationParameters(options, {});
    return cephTask(
      this.scope,
      "post",
      ["pool"],
      poolParameters(config, true),
      options,
    );
  }
}
/** One native pool; changing replicas or deleting data is explicit and never automatically retried. */
export class CephPool {
  /** Validates native identity without remote discovery or background monitoring.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: CephScope,
    /** Native pool name. */ public readonly name: string,
  ) {
    cephPoolName(name);
  }
  /** Reads the actual pool status endpoint, not its directory index; verbose preserves native statistics/application data. */
  async status(
    options: ReadOptions & {
      /** Request native statistics and applications. */ verbose?: boolean;
    } = {},
  ): Promise<CephPoolInfo> {
    const parameters = operationParameters(options, { verbose: "boolean" });
    return parsePoolInfo(
      await this.scope.raw.get(
        cephPath(this.scope, "pool", this.name, "status"),
        { parameters, ...(options.signal ? { signal: options.signal } : {}) },
      ),
      false,
    );
  }
  /** Updates explicit native settings. Replica/CRUSH changes inspect current type/replicas first.
   * Reductions require allowReplicationReduction:true; size requires minSize because native size resets the minimum.
   * No native digest exists: coordinate concurrent writers externally; inspection is not an atomic guarantee.
   */
  async update(
    config: CephPoolSettings,
    options: CephPoolUpdateOptions = {},
  ): Promise<ProxmoxTask> {
    const controls = operationParameters(options, {
      allowReplicationReduction: "boolean",
    });
    const parameters = poolParameters(config, false);
    if (Object.keys(parameters).length === 0) {
      throwValidationError("parameters", "required");
    }
    const read = options.signal ? { signal: options.signal } : {};
    if (
      parameters.size !== undefined ||
      parameters.min_size !== undefined ||
      parameters.crush_rule !== undefined
    ) {
      await this.validateReplicaChange(
        parameters,
        controls.allowReplicationReduction === true,
        read,
      );
    }
    return cephTask(this.scope, "put", ["pool", this.name], parameters, read);
  }
  /** Checks source-reported pool type/replicas only when native settings could silently reduce/reset or be ignored. */
  private async validateReplicaChange(
    parameters: Record<string, string | number | boolean>,
    allowReduction: boolean,
    options: ReadOptions,
  ): Promise<void> {
    const current = (await new CephPools(this.scope).list(options)).find(
      (pool) => pool.name === this.name,
    );
    if (
      !current ||
      current.size === undefined ||
      current.minSize === undefined ||
      (current.type !== "replicated" && current.type !== "erasure")
    ) {
      throw new ProxmoxUnsupportedError();
    }
    if (
      current.type === "erasure" &&
      (parameters.size !== undefined || parameters.crush_rule !== undefined)
    ) {
      throw new ProxmoxUnsupportedError();
    }
    if (
      parameters.size !== undefined &&
      Number(parameters.size) !== current.size &&
      Number(parameters.min_size) === current.minSize
    ) {
      // Native set_pool skips unchanged min_size using a pre-size-change snapshot.
      throw new ProxmoxUnsupportedError();
    }
    const size =
      parameters.size === undefined ? current.size : Number(parameters.size);
    const minimum =
      parameters.min_size === undefined
        ? current.minSize
        : Number(parameters.min_size);
    if (
      minimum > size ||
      (!allowReduction && (size < current.size || minimum < current.minSize))
    ) {
      throwValidationError("parameters", "range");
    }
  }
  /** Irreversibly deletes this explicit pool; native in-use checks stay enabled unless force:true.
   * Related Proxmox storage definitions are never removed. EC profile cleanup separately defaults false.
   */
  async delete(options: CephPoolDeleteOptions): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, {
      destroy: "boolean",
      force: "boolean",
      removeErasureProfile: "boolean",
    });
    if (parameters.destroy !== true) {
      throwValidationError("parameters", "required");
    }
    const native = {
      force: parameters.force ?? false,
      remove_storages: false,
      remove_ecprofile: parameters.removeErasureProfile ?? false,
    };
    return cephTask(
      this.scope,
      "delete",
      ["pool", this.name],
      native,
      options.signal ? { signal: options.signal } : {},
    );
  }
}
