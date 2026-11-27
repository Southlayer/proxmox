import { operationParameters } from "../qemu/requests.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseObject, textField, numberField } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import {
  cephPath,
  cephOSDId,
  cephTask,
  cephWrite,
  readCephSafety,
} from "./requests.js";
import type { CephScope } from "./requests.js";
import type { CephSafety } from "./types.js";
import { cephDaemonOperation } from "./daemons.js";
import { parseOSDTree, parseOSDMetadata } from "./osd-status.js";
import { osdCreationParameters } from "./osd-configuration.js";
import type {
  CephOSDInfo,
  CephOSDTree,
  CephOSDMetadata,
  CephOSDConfiguration,
  CephOSDDeleteOptions,
  CephOSDLVInfo,
} from "./osd-types.js";

/** Native OSD discovery/creation; no independent disk manager or implicit device formatting. */
export class CephOSDs {
  /** Retains inert client/node dependencies.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: CephScope) {}
  /** Reads native CRUSH tree and typed OSD leaves with bounded traversal; no resource handle per entry. */
  async tree(options: ReadOptions = {}): Promise<CephOSDTree> {
    operationParameters(options, {});
    return parseOSDTree(
      await this.scope.raw.get(cephPath(this.scope, "osd"), options),
    );
  }
  /** Explicitly lists typed OSD leaves from one native tree request; no cached or inferred free capacity. */
  async list(options: ReadOptions = {}): Promise<readonly CephOSDInfo[]> {
    return (await this.tree(options)).osds;
  }
  /** Creates an inert numeric OSD handle; construction does not check existence or device ownership. */
  get(id: number): CephOSD {
    return new CephOSD(this.scope, cephOSDId(id));
  }
  /** Destructively initializes explicitly selected remote BlueStore devices; destroy:true is mandatory.
   * Native permission policy for this endpoint is root@pam in the pinned schema, not an invented ACL bypass.
   * @returns Native creation task; accepted work is not proof of healthy data replication.
   */
  async create(
    config: CephOSDConfiguration,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    operationParameters(options, {});
    return cephTask(
      this.scope,
      "post",
      ["osd"],
      osdCreationParameters(config),
      options,
    );
  }
}
/** One numeric OSD; destructive removal is separate from native in/out and daemon lifecycle. */
export class CephOSD {
  /** Retains and validates numeric identity without network or remote device I/O.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: CephScope,
    /** Native numeric OSD identity. */ public readonly id: number,
  ) {
    cephOSDId(id);
  }
  /** Reads current OSD state/capacity/latency from the native tree, or undefined when absent. */
  async status(options: ReadOptions = {}): Promise<CephOSDInfo | undefined> {
    return (await new CephOSDs(this.scope).list(options)).find(
      (osd) => osd.id === this.id,
    );
  }
  /** Reads native remote daemon/device metadata; does not open paths or expose keyrings through automatic logs. */
  async metadata(options: ReadOptions = {}): Promise<CephOSDMetadata> {
    operationParameters(options, {});
    const metadata = parseOSDMetadata(
      await this.scope.raw.get(
        cephPath(this.scope, "osd", String(this.id), "metadata"),
        options,
      ),
    );
    if (metadata.id !== this.id) {
      throw new ProxmoxResponseError();
    }
    return metadata;
  }
  /** Reads native block/db/wal LVM details; absent devices and pre-LVM OSDs can fail natively. */
  async lvInfo(
    type: "block" | "db" | "wal" = "block",
    options: ReadOptions = {},
  ): Promise<CephOSDLVInfo> {
    operationParameters(options, {});
    const parameters = operationParameters(
      { type },
      { type: ["block", "db", "wal"] },
      false,
    );
    const data = responseObject(
      await this.scope.raw.get(
        cephPath(this.scope, "osd", String(this.id), "lv-info"),
        { parameters, ...options },
      ),
    );
    return {
      name: textField(data, "lv_name"),
      path: textField(data, "lv_path"),
      uuid: textField(data, "lv_uuid"),
      volumeGroup: textField(data, "vg_name"),
      sizeBytes: numberField(data, "lv_size"),
      createdAt: textField(data, "creation_time"),
      raw: { ...data },
    };
  }
  /** Retrieves explicit native safe-to-destroy evidence; a race or later state change can invalidate it. */
  safeToDestroy(options: ReadOptions = {}): Promise<CephSafety> {
    return readCephSafety(this.scope, "osd", this.id, "destroy", options);
  }
  /** Explicitly marks this OSD in; native placement/recovery can follow. Returns a synchronous acknowledgement. */
  async markIn(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    await cephWrite(
      this.scope,
      "post",
      ["osd", String(this.id), "in"],
      {},
      options,
    );
  }
  /** Explicitly marks this OSD out; does not stop, destroy or certify it is safe to remove. */
  async markOut(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    await cephWrite(
      this.scope,
      "post",
      ["osd", String(this.id), "out"],
      {},
      options,
    );
  }
  /** Explicit OSD daemon start, without changing cluster flags or selecting another daemon. */
  start(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return cephDaemonOperation(this.scope, `osd.${this.id}`, "start", options);
  }
  /** Explicit OSD daemon stop; does not mark out, destroy or guarantee data safety. */
  stop(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return cephDaemonOperation(this.scope, `osd.${this.id}`, "stop", options);
  }
  /** Explicit OSD daemon restart; no noout/recovery flag is silently changed. */
  restart(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return cephDaemonOperation(
      this.scope,
      `osd.${this.id}`,
      "restart",
      options,
    );
  }
  /** Explicitly requests native scrub/deep scrub, returning synchronous acceptance rather than a fabricated task. */
  async scrub(
    options: ReadOptions & {
      /** Explicit native deep scrub selection. */ deep?: boolean;
    } = {},
  ): Promise<void> {
    const parameters = operationParameters(options, { deep: "boolean" });
    await cephWrite(
      this.scope,
      "post",
      ["osd", String(this.id), "scrub"],
      parameters,
      options.signal ? { signal: options.signal } : {},
    );
  }
  /** Irreversibly destroys this explicit OSD. Native in/up/ownership checks remain authoritative.
   * destroy:true is mandatory; underlying LV/device wiping additionally requires cleanup:true.
   * Native safe-to-destroy evidence must be reviewed separately; marked-out alone is insufficient.
   */
  async delete(options: CephOSDDeleteOptions): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, {
      destroy: "boolean",
      cleanup: "boolean",
    });
    if (parameters.destroy !== true) {
      throwValidationError("parameters", "required");
    }
    delete parameters.destroy;
    parameters.cleanup ??= false;
    return cephTask(
      this.scope,
      "delete",
      ["osd", String(this.id)],
      parameters,
      options.signal ? { signal: options.signal } : {},
    );
  }
}
