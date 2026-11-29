import { LXCSnapshots } from "./snapshots.js";
import { LXCConfigurationResource } from "./config-resource.js";
import { ContainerMetrics } from "../metrics/index.js";
import { Consoles } from "../console/index.js";
import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseObject,
  validateNodeName,
  validateVmid,
} from "../../shared/data.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import { serializeLXC } from "./configuration.js";
import type { LXCConfig } from "./configuration.js";
import { Firewall } from "../firewall/firewall.js";
import { VMBackup } from "../backups/backups.js";
import { throwValidationError } from "../../errors.js";

/** Digest-protected synchronous native config update settings. */
export interface LXCWriteOptions extends ReadOptions {
  /** SHA-1 native config digest for optimistic concurrency. */ digest?: string;
  /** Explicit native keys to delete; volume deletion may leave unused storage. */ delete?: string;
  /** Explicit pending keys to revert. */ revert?: string;
}
/** Clone placement; cloning never starts the target. */
export interface LXCCloneOptions extends ReadOptions {
  /** Destination hostname. */ hostname?: string;
  /** Full copy rather than linked clone. */ full?: boolean;
  /** Destination storage. */ storage?: string;
  /** Destination node; subject to shared-storage constraints. */ target?: string;
  /** Destination resource pool. */ pool?: string;
  /** Description for the clone. */ description?: string;
  /** Source snapshot. */ snapname?: string;
  /** Bandwidth limit in KiB/s. */ bwlimit?: number;
}
/** Migration placement; native HA may handle managed container migration. */
export interface LXCMigrateOptions extends ReadOptions {
  /** Required destination node. */ target: string;
  /** Restart container migration, rather than live QEMU migration. */ restart?: boolean;
  /** Restart timeout in seconds. */ timeout?: number;
  /** Bandwidth limit in KiB/s. */ bwlimit?: number;
  /** Destination storage mapping. */ "target-storage"?: string;
}
/** Inert native LXC handle; does not expose an invented Guest Agent. */
export class Container {
  /** Native disk/config snapshot lifecycle; no RAM-state emulation. */
  get snapshots(): LXCSnapshots {
    return new LXCSnapshots(this.raw, this.path(), this.tasks);
  }
  /** Current/desired/pending configuration access, separate from configure(). */
  get config(): LXCConfigurationResource {
    return new LXCConfigurationResource(this.raw, this.path());
  }
  /** Explicit native historical data access; no collection starts on access. */
  get metrics(): ContainerMetrics {
    return new ContainerMetrics(
      this.raw,
      this.path(),
      this.node,
      this.vmid,
      (options) => this.status(options),
    );
  }
  /** Native console creation; caller owns authenticated connection and cleanup. */
  get console(): Consoles {
    return new Consoles(this.raw, this.path(), "lxc");
  }
  /** Creates a handle without checking remote existence. @internal */
  constructor(
    private readonly raw: RawApi,
    /** Source node; refresh placement after migration. */ readonly node: string,
    /** Container identifier. */ readonly vmid: number,
    private readonly tasks: () => Tasks,
  ) {
    validateNodeName(node);
    validateVmid(vmid);
  }
  /** Creates native guest firewall access without activating it. */
  get firewall(): Firewall {
    return new Firewall(
      { raw: this.raw, tasks: this.tasks },
      this.path("firewall"),
      "vm",
    );
  }
  /** Creates explicit vzdump backup access; no pruning or restore occurs on access. */
  get backup(): VMBackup {
    return new VMBackup(
      { raw: this.raw, tasks: this.tasks },
      this.node,
      this.vmid,
    );
  }
  /** Reads host-side utilization and state; requires VM.Audit. */
  async status(options: ReadOptions = {}): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(this.path("status", "current"), options),
    );
  }
  /** Reads desired config by default, or active config with current=true; requires VM.Audit. */
  async configuration(
    current = false,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(this.path("config"), {
        ...options,
        parameters: { current },
      }),
    );
  }
  /** Reads native pending evidence without inventing restart requirements; requires VM.Audit. */
  pending(options: ReadOptions = {}): Promise<unknown> {
    return this.raw.get(this.path("pending"), options);
  }
  /** Updates config synchronously; acceptance does not mean every setting is live. */
  configure(
    config: LXCConfig,
    options: LXCWriteOptions = {},
  ): Promise<unknown> {
    return this.raw.put(this.path("config"), {
      ...options,
      parameters: {
        ...serializeLXC(config),
        ...operationParameters(options, {
          digest: "string",
          delete: "string",
          revert: "string",
        }),
      },
    });
  }
  /** Starts the container; requires VM.PowerMgmt. */
  start(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return this.task("POST", ["status", "start"], {}, options);
  }
  /** Stops the container forcibly; requires VM.PowerMgmt. */
  stop(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return this.task("POST", ["status", "stop"], {}, options);
  }
  /** Requests graceful shutdown; does not silently force-stop. */
  shutdown(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return this.task("POST", ["status", "shutdown"], {}, options);
  }
  /** Requests reboot through the native container lifecycle. */
  reboot(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return this.task("POST", ["status", "reboot"], {}, options);
  }
  /** Suspends container processes; not a QEMU RAM snapshot. */
  suspend(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return this.task("POST", ["status", "suspend"], {}, options);
  }
  /** Resumes a suspended container. */
  resume(options: ReadOptions = {}): Promise<ProxmoxTask> {
    return this.task("POST", ["status", "resume"], {}, options);
  }
  /** Converts a stopped container to a template; native response is synchronous null. */
  template(options: ReadOptions = {}): Promise<unknown> {
    return this.raw.post(this.path("template"), options);
  }
  /** Clones explicitly to an allocated target ID; requires VM.Clone and target allocation privileges. */
  clone(vmid: number, options: LXCCloneOptions = {}): Promise<ProxmoxTask> {
    validateVmid(vmid);
    return this.task(
      "POST",
      ["clone"],
      {
        ...operationParameters(options, {
          hostname: "string",
          full: "boolean",
          storage: "string",
          target: "string",
          pool: "string",
          description: "string",
          snapname: "string",
          bwlimit: "number",
        }),
        newid: vmid,
      },
      options,
    );
  }
  /** Migrates to an explicit node; stored handles can stale after completion. Requires VM.Migrate. */
  migrate(options: LXCMigrateOptions): Promise<ProxmoxTask> {
    validateNodeName(options.target);
    return this.task(
      "POST",
      ["migrate"],
      operationParameters(options, {
        target: "string",
        restart: "boolean",
        timeout: "integer",
        bwlimit: "number",
        "target-storage": "string",
      }),
      options,
    );
  }
  /** Grows rootfs or a volume mount using native absolute or +relative binary units; never shrinks upstream. */
  resize(
    disk: string,
    size: string,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    if (
      !/^(rootfs|mp(?:0|[1-9]\d{0,2}))$/.test(disk) ||
      (disk.startsWith("mp") && Number(disk.slice(2)) > 255) ||
      !/^\+?\d+(\.\d+)?[KMGT]?$/.test(size)
    ) {
      throwValidationError("parameters", "format");
    }
    return this.task("PUT", ["resize"], { disk, size }, options);
  }
  /** Explicitly destroys this container and native owned volumes; requires VM.Allocate. */
  delete(
    options: ReadOptions & {
      /** Explicit irreversible deletion acknowledgement. */ destroy: true;
    },
  ): Promise<ProxmoxTask> {
    if (options.destroy !== true) {
      throwValidationError("parameters", "required");
    }
    operationParameters(options, { destroy: "boolean" });
    return this.task(
      "DELETE",
      [],
      {},
      { ...(options.signal ? { signal: options.signal } : {}) },
    );
  }
  /** Constructs individual decoded segments without changing the trusted API origin. */
  private path(...suffix: string[]): string[] {
    return ["nodes", this.node, "lxc", String(this.vmid), ...suffix];
  }
  /** Submits exactly once and validates native UPID; local cancellation never cancels remote work. */
  private async task(
    method: "POST" | "PUT" | "DELETE",
    suffix: string[],
    parameters: Record<string, string | number | boolean>,
    options: ReadOptions,
  ): Promise<ProxmoxTask> {
    const request = {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters,
    };
    let value: unknown;
    if (method === "POST") {
      value = await this.raw.post(this.path(...suffix), request);
    } else if (method === "PUT") {
      value = await this.raw.put(this.path(...suffix), request);
    } else {
      value = await this.raw.delete(this.path(...suffix), request);
    }
    return taskResponse({ tasks: this.tasks }, value);
  }
}
