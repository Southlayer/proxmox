import { operationParameters } from "../qemu/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
  optionalNumber,
  optionalBoolean,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { validateIP } from "../../shared/network.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { throwValidationError } from "../../errors.js";
import { requireRecord } from "../../core/validation.js";
import { cephPath, cephServiceId, cephTask } from "./requests.js";
import type { CephScope } from "./requests.js";

/** Native MON/MGR/MDS families sharing verified list/create/remove/service contracts. */
export type CephDaemonType = "mon" | "mgr" | "mds";
/** Common creation identity; requesting node determines placement, not merely the daemon name. */
export interface CephDaemonConfiguration {
  /** Explicit native service ID. */ id: string;
}
/** Native monitor creation; may also create the first manager as a native side effect. */
export interface CephMonitorConfiguration extends CephDaemonConfiguration {
  /** Explicit monitor IPv4/IPv6 addresses within the Ceph public networks; otherwise native autodetection. */ addresses?: readonly string[];
}
/** Only MON creation accepts monitor addresses; other daemon creation remains a plain identity object. */
export type CephDaemonCreate<Kind extends CephDaemonType> = Kind extends "mon"
  ? CephMonitorConfiguration
  : CephDaemonConfiguration;
/** Native daemon discovery, retaining scope-specific optional fields without fabricated state. */
export interface CephDaemonInfo {
  /** Native daemon identity. */ id: string;
  /** Native host association, if supplied. */ host?: string | undefined;
  /** Native advertised Ceph address/vector, not parsed as a single IP. */ address?:
    string | undefined;
  /** Native MGR/MDS state when supplied. */ state?: string | undefined;
  /** Native MON quorum membership, when supplied. */ quorum?:
    boolean | undefined;
  /** Native daemon rank; -1 may identify a standby MDS. */ rank?:
    number | undefined;
  /** CephFS association; native null for unbound standby is preserved. */ filesystem?:
    string | null | undefined;
  /** Full native Ceph daemon version. */ version?: string | undefined;
  /** Native MDS replay-standby state. */ standbyReplay?: boolean | undefined;
  /** Complete native daemon metadata, including local service/data-directory evidence. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Explicit destructive daemon removal; no implicit replacement/failover strategy. */
export interface CephDaemonDeleteOptions extends ReadOptions {
  /** Acknowledge that removal can affect quorum, manager availability or CephFS. */ destroy: true;
}
/** Parses schema-verified daemon metadata; addresses remain native Ceph endpoint strings. */
function parseDaemon(value: unknown): CephDaemonInfo {
  const data = responseObject(value);
  return {
    id: textField(data, "name"),
    host: optionalText(data, "host"),
    address: optionalText(data, "addr"),
    state: optionalText(data, "state"),
    quorum: optionalBoolean(data, "quorum"),
    rank: optionalNumber(data, "rank"),
    filesystem: data.fs_name === null ? null : optionalText(data, "fs_name"),
    version: optionalText(data, "ceph_version"),
    standbyReplay: optionalBoolean(data, "standby_replay"),
    raw: { ...data },
  };
}
/** Serializes explicit native MON address lists without permitting list/property injection. */
function monitorAddresses(value: unknown): string {
  if (!Array.isArray(value) || value.length === 0 || value.length > 16) {
    throwValidationError("parameters", "format");
  }
  for (const address of value) {
    validateIP(address);
  }
  return value.join(",");
}
/** Explicit native daemon lifecycle; no whole-cluster target or implicit restart is selected. */
export async function cephDaemonOperation(
  scope: CephScope,
  service: string,
  action: "start" | "stop" | "restart",
  options: ReadOptions,
): Promise<ProxmoxTask> {
  operationParameters(options, {});
  return cephTask(scope, "post", [action], { service }, options);
}
/** Typed native MON/MGR/MDS collection; conditional creation reflects one actual schema difference. */
export class CephDaemons<Kind extends CephDaemonType = CephDaemonType> {
  /** Validates fixed resource kind without native discovery, timers or daemon changes.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: CephScope,
    private readonly kind: Kind,
  ) {
    operationParameters({ kind }, { kind: ["mon", "mgr", "mds"] }, false);
  }
  /** Lists native cluster-visible/configured daemons; local directory/service flags remain raw evidence. */
  async list(options: ReadOptions = {}): Promise<CephDaemonInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(cephPath(this.scope, this.kind), options),
      parseDaemon,
    );
  }
  /** Returns an inert daemon handle without proving existence or selecting replacement nodes. */
  get(id: string): CephDaemon {
    return new CephDaemon(this.scope, this.kind, cephServiceId(id));
  }
  /** Explicitly creates a daemon on the requesting node; MON creation can natively auto-create the first MGR.
   * @returns Native task; acknowledgement does not establish healthy quorum or successful failover.
   */
  async create(
    config: CephDaemonCreate<Kind>,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    operationParameters(options, {});
    const settings: CephMonitorConfiguration = config;
    requireRecord(config, "parameters");
    const { addresses, ...scalar } = settings;
    const parameters = operationParameters(scalar, { id: "string" }, false);
    const id = cephServiceId(parameters.id);
    delete parameters.id;
    if (addresses !== undefined) {
      if (this.kind !== "mon") {
        throwValidationError("parameters", "format");
      }
      parameters["mon-address"] = monitorAddresses(addresses);
    }
    return cephTask(this.scope, "post", [this.kind, id], parameters, options);
  }
}
/** One MON/MGR/MDS resource; node association and cluster identity remain separate. */
export class CephDaemon {
  /** Validates explicit native identity locally; construction performs no network requests.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: CephScope,
    private readonly kind: CephDaemonType,
    /** Native daemon ID. */ public readonly id: string,
  ) {
    cephServiceId(id);
    operationParameters({ kind }, { kind: ["mon", "mgr", "mds"] }, false);
  }
  /** Reads this daemon's current entry through the native list; absence is ACL/state-sensitive. */
  async status(options: ReadOptions = {}): Promise<CephDaemonInfo | undefined> {
    return (await new CephDaemons(this.scope, this.kind).list(options)).find(
      (daemon) => daemon.id === this.id,
    );
  }
  /** Explicit daemon restart, potentially disrupting availability; returns the native service task. */
  restart(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return cephDaemonOperation(
      this.scope,
      `${this.kind}.${this.id}`,
      "restart",
      options,
    );
  }
  /** Explicit daemon start, without choosing another daemon or performing failover orchestration. */
  start(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return cephDaemonOperation(
      this.scope,
      `${this.kind}.${this.id}`,
      "start",
      options,
    );
  }
  /** Explicit daemon stop, potentially affecting quorum/data availability; no automatic safety override. */
  stop(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return cephDaemonOperation(
      this.scope,
      `${this.kind}.${this.id}`,
      "stop",
      options,
    );
  }
  /** Explicitly destroys this daemon; native safety checks remain authoritative and racy evidence is not a guarantee.
   * MON removal does not automatically remove a colocated MGR. No other daemon is selected for cleanup.
   */
  async delete(options: CephDaemonDeleteOptions): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, { destroy: "boolean" });
    if (parameters.destroy !== true) {
      throwValidationError("parameters", "required");
    }
    return cephTask(
      this.scope,
      "delete",
      [this.kind, this.id],
      {},
      options.signal ? { signal: options.signal } : {},
    );
  }
}
