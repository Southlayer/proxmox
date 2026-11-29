import { VMPassthrough } from "../hardware/index.js";
import { VMMetrics } from "../metrics/index.js";
import { Consoles } from "../console/index.js";
import { VMBackup } from "../backups/backups.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  optionalText,
  optionalNumber,
  optionalBoolean,
  numberField,
  textField,
  responseObject,
  validateVmid,
  validateNodeName,
} from "../../shared/data.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { VMConfigurationResource } from "./configuration.js";
import { CloudInit } from "../cloud-init/resource.js";
import { GuestAgent } from "../guest-agent/agent.js";
import { Firewall } from "../firewall/firewall.js";
import { VMDisks } from "./disks.js";
import { VMInterfaces } from "./interfaces.js";
import { VMSnapshots } from "./snapshots.js";
import { operationParameters, submitTask, vmPath } from "./requests.js";
import type { VmScope, NativeOptions } from "./requests.js";
import type {
  VMStatus,
  VMConfig,
  ConfigUpdateOptions,
  CloneOptions,
  MigrationOptions,
  DeleteVMOptions,
  PowerOptions,
  ShutdownOptions,
  SuspendOptions,
} from "./types.js";

/** Validates native status/discovery data without inventing unavailable utilization fields. */
export function parseVMStatus(value: unknown): VMStatus {
  const data = responseObject(value);
  const vmid = numberField(data, "vmid");
  if (!Number.isSafeInteger(vmid) || vmid < 100 || vmid > 999_999_999) {
    throw new ProxmoxResponseError();
  }
  return {
    vmid,
    status: textField(data, "status"),
    name: optionalText(data, "name"),
    template: optionalBoolean(data, "template"),
    cpu: optionalNumber(data, "cpu"),
    mem: optionalNumber(data, "mem"),
    maxmem: optionalNumber(data, "maxmem"),
    uptime: optionalNumber(data, "uptime"),
    raw: { ...data },
  };
}
/**
 * Inert node-scoped VM handle. A migration can stale its node; explicitly rediscover through client.qemu.find().
 * All writes are submitted once. Cancellation stops local waiting, never remote execution.
 */
export class VirtualMachine {
  /** Explicit guest hardware assignment; access never configures the host. */
  get passthrough(): VMPassthrough {
    return new VMPassthrough(this.scope);
  }
  /** Explicit native historical data access; no collection starts on access. */
  get metrics(): VMMetrics {
    return new VMMetrics(
      this.scope.raw,
      vmPath(this.scope),
      this.scope.node,
      this.scope.vmid,
      () => this.scope.tasks().closeSignal,
    );
  }
  /** Native console creation; caller owns authenticated connection and cleanup. */
  get console(): Consoles {
    return new Consoles(this.scope.raw, vmPath(this.scope), "qemu");
  }
  private backupResource?: VMBackup;
  /** Lazy explicit native backup operations; no backup, pruning or guest stop is implicit. */
  get backup(): VMBackup {
    return (this.backupResource ??= new VMBackup(
      this.scope,
      this.scope.node,
      this.scope.vmid,
    ));
  }

  private firewallResource?: Firewall;
  /** Lazy VM firewall using the existing native VM scope; no guest or firewall activation. */
  get firewall(): Firewall {
    return (this.firewallResource ??= new Firewall(
      this.scope,
      vmPath(this.scope, "firewall"),
      "vm",
    ));
  }
  private agentResource: GuestAgent | undefined;
  /** Returns Guest Agent access lazily without probing or installing the guest service. */
  get agent(): GuestAgent {
    this.agentResource ??= new GuestAgent(this.scope);
    return this.agentResource;
  }
  private cloudInitResource: CloudInit | undefined;
  /** Returns inert native Cloud-Init management without reading configuration or snippets. */
  get cloudInit(): CloudInit {
    this.cloudInitResource ??= new CloudInit(this.scope);
    return this.cloudInitResource;
  }
  private configuration: VMConfigurationResource | undefined;
  private diskResource: VMDisks | undefined;
  private interfaceResource: VMInterfaces | undefined;
  private snapshotResource: VMSnapshots | undefined;
  /** Creates disk management lazily without listing storage or devices. */
  get disks(): VMDisks {
    this.diskResource ??= new VMDisks(this.scope);
    return this.diskResource;
  }
  /** Creates NIC management lazily without reading configuration. */
  get interfaces(): VMInterfaces {
    this.interfaceResource ??= new VMInterfaces(this.scope);
    return this.interfaceResource;
  }
  /** Creates snapshot access lazily; storage capability is checked remotely upon submission. */
  get snapshots(): VMSnapshots {
    this.snapshotResource ??= new VMSnapshots(this.scope);
    return this.snapshotResource;
  }
  /** Creates a validated local scope without checking remote existence.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: VmScope) {
    validateNodeName(scope.node);
    validateVmid(scope.vmid);
  }
  /** Stable VM identifier; not proof of remote existence or current node placement. */
  get vmid(): number {
    return this.scope.vmid;
  }
  /** Source node; immutable even after migration completes. */
  get node(): string {
    return this.scope.node;
  }
  /** Lazily creates config access without I/O. */
  get config(): VMConfigurationResource {
    this.configuration ??= new VMConfigurationResource(this.scope);
    return this.configuration;
  }
  /** Reads native current power/utilization status; requires VM.Audit. */
  async status(options: ReadOptions = {}): Promise<VMStatus> {
    operationParameters(options, {});
    const status = parseVMStatus(
      await this.scope.raw.get(
        vmPath(this.scope, "status", "current"),
        options,
      ),
    );
    if (status.vmid !== this.vmid) {
      throw new ProxmoxResponseError();
    }
    return status;
  }
  /** Updates desired config without an automatic restart; returns null or a native task. */
  configure(
    config: VMConfig,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    return this.config.update(config, options);
  }
  /** Starts the VM; task completion does not establish guest OS readiness. Requires VM.PowerMgmt. */
  start(options: PowerOptions = {}): Promise<ProxmoxTask> {
    return this.power("start", options, { timeout: "integer" });
  }
  /** Forces immediate power off; may lose guest data. Requires VM.PowerMgmt. */
  stop(options: PowerOptions = {}): Promise<ProxmoxTask> {
    return this.power("stop", options, { timeout: "integer" });
  }
  /** Requests graceful shutdown; no forced stop unless forceStop is explicitly true. */
  shutdown(options: ShutdownOptions = {}): Promise<ProxmoxTask> {
    return this.power("shutdown", options, {
      timeout: "integer",
      forceStop: "boolean",
    });
  }
  /** Explicitly shuts down and starts the guest; the upstream reboot applies pending configuration. */
  reboot(options: PowerOptions = {}): Promise<ProxmoxTask> {
    return this.power("reboot", options, { timeout: "integer" });
  }
  /** Hard resets the guest; may lose data and does not provide graceful shutdown semantics. */
  reset(options: NativeOptions = {}): Promise<ProxmoxTask> {
    return this.power("reset", options, {});
  }
  /** Suspends to RAM or explicitly to disk; hibernation also requires disk/storage privileges. */
  suspend(options: SuspendOptions = {}): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, {
      todisk: "boolean",
      statestorage: "string",
    });
    if (parameters.statestorage !== undefined && parameters.todisk !== true) {
      throwValidationError("parameters", "format");
    }
    return submitTask(
      this.scope,
      "POST",
      ["status", "suspend"],
      parameters,
      options,
    );
  }
  /** Resumes a paused guest. A guest hibernated to disk is started using start(), per upstream. */
  resume(options: NativeOptions = {}): Promise<ProxmoxTask> {
    return this.power("resume", options, {});
  }
  /**
   * Clones a VM/template; a full copy is automatic for ordinary VMs.
   * @returns Native clone task, not a pre-resolved destination handle.
   * @throws {ProxmoxError} For allocation, storage, permission or unknown submission failure.
   */
  clone(options: CloneOptions): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, {
      newid: "integer",
      name: "string",
      description: "string",
      full: "boolean",
      storage: "string",
      target: "string",
      pool: "string",
      snapname: "string",
      format: ["raw", "qcow2", "vmdk"],
      bwlimit: "integer",
    });
    validateVmid(options.newid);
    if (options.target !== undefined) {
      validateNodeName(options.target);
    }
    return submitTask(this.scope, "POST", ["clone"], parameters, options);
  }
  /** Converts a stopped guest and its disks into a template; requires VM.Allocate. */
  template(options: NativeOptions = {}): Promise<ProxmoxTask> {
    return submitTask(
      this.scope,
      "POST",
      ["template"],
      operationParameters(options, {}),
      options,
    );
  }
  /** Migrates explicitly; this handle remains scoped to its original node afterwards. */
  migrate(options: MigrationOptions): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, {
      target: "string",
      online: "boolean",
      "with-local-disks": "boolean",
      targetstorage: "string",
      bwlimit: "integer",
    });
    validateNodeName(options.target);
    if (options.target === this.node) {
      throwValidationError("parameters", "format");
    }
    return submitTask(this.scope, "POST", ["migrate"], parameters, options);
  }
  /**
   * Destroys this VM, all owned/used volumes, VM ACLs and firewall rules. Never retried.
   * Unreferenced-volume destruction and global reference purge require explicit options.
   */
  delete(options: DeleteVMOptions = {}): Promise<ProxmoxTask> {
    return submitTask(
      this.scope,
      "DELETE",
      [],
      operationParameters(options, {
        purge: "boolean",
        "destroy-unreferenced-disks": "boolean",
      }),
      options,
    );
  }
  /** Performs one documented power request through the same task restoration boundary. */
  private power(
    action: string,
    options: NativeOptions,
    rules: ParametersRules,
  ): Promise<ProxmoxTask> {
    return submitTask(
      this.scope,
      "POST",
      ["status", action],
      operationParameters(options, rules),
      options,
    );
  }
}
/** Endpoint-specific power option whitelist shared by the small high-level workflow. */
type ParametersRules = Readonly<
  Record<string, import("./requests.js").OptionRule>
>;
