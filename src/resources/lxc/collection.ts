import { provisionLXC } from "../provisioning/index.js";
import type { LXCProvisioningPlan } from "../provisioning/index.js";
import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseArray,
  responseObject,
  validateNodeName,
  validateVmid,
} from "../../shared/data.js";
import { Cluster } from "../cluster/cluster.js";
import type { ClusterResource } from "../cluster/types.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import { Container } from "./container.js";
import { serializeLXC } from "./configuration.js";
import type { LXCConfig } from "./configuration.js";

/** Explicit creation inputs; no implicit guest start, HA registration or overwrite. */
export interface LXCCreateOptions extends ReadOptions {
  /** Qualified template or backup volume; restore additionally requires restore=true. */ ostemplate: string;
  /** Target storage. */ storage?: string;
  /** Target resource pool. */ pool?: string;
  /** Initial root password; sensitive, never logged by the SDK. */ password?: string;
  /** Literal OpenSSH public keys separated by newlines. */ "ssh-public-keys"?: string;
  /** Restore from an archive instead of extracting an OS template. */ restore?: boolean;
  /** Generate new guest identity during restore. */ unique?: boolean;
}
/** Node-local LXC discovery and provisioning; construction is inert. */
export class LXC {
  /** Native node identity for explicit provisioning scope checks. */
  get nodeName(): string {
    return this.node;
  }
  /** Checks global ACL-visible VMID availability; native creation remains authoritative and non-atomic. */
  assertVmidAvailable(
    vmid: number,
    options: ReadOptions = {},
  ): Promise<number> {
    return new Cluster(this.raw).assertVmidAvailable(vmid, options);
  }

  /** Creates an explicit demand-driven provisioning execution; no write is issued until wait(). */
  provision(plan: LXCProvisioningPlan) {
    return provisionLXC(this, plan);
  }

  /** Retains shared client resources without opening connections. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly node: string,
    private readonly tasks: () => Tasks,
  ) {
    validateNodeName(node);
  }
  /** Lists ACL-visible containers with native optional utilization fields; requires VM.Audit. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["nodes", this.node, "lxc"], options),
      responseObject,
    );
  }
  /** Constructs a handle without fetching existence or status. */
  get(vmid: number): Container {
    return new Container(this.raw, this.node, vmid, this.tasks);
  }
  /** Creates or restores a container once; requires VM.Allocate, Datastore.AllocateSpace and native feature privileges. */
  async create(
    vmid: number,
    config: LXCConfig,
    options: LXCCreateOptions,
  ): Promise<ProxmoxTask> {
    validateVmid(vmid);
    const parameters = operationParameters(options, {
      ostemplate: "string",
      storage: "string",
      pool: "string",
      password: "string",
      "ssh-public-keys": "string",
      restore: "boolean",
      unique: "boolean",
    });
    if (
      typeof parameters.ostemplate !== "string" ||
      !parameters.ostemplate.trim()
    ) {
      throwValidationError("parameters", "required");
    }
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.post(["nodes", this.node, "lxc"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: {
          ...serializeLXC(config),
          ...parameters,
          vmid,
          start: false,
          force: false,
          "ha-managed": false,
        },
      }),
    );
  }
}
/** Cluster discovery without a migration-sensitive placement cache. */
export class ClusterLXC {
  /** Saves lazy resource resolvers; no network requests on construction. @internal */
  constructor(
    private readonly cluster: () => Cluster,
    private readonly forNode: (node: string) => LXC,
  ) {}
  /** Lists only ACL-visible LXC entries, excluding QEMU. */
  async list(options: ReadOptions = {}): Promise<ClusterResource[]> {
    return (await this.cluster().resources({ ...options, type: "vm" })).filter(
      (entry) => entry.type === "lxc",
    );
  }
  /** Resolves current placement once; undefined means absent from ACL-filtered discovery. */
  async find(
    vmid: number,
    options: ReadOptions = {},
  ): Promise<Container | undefined> {
    validateVmid(vmid);
    const entry = (await this.list(options)).find((item) => item.vmid === vmid);
    if (!entry) {
      return undefined;
    }
    if (!entry.node) {
      throw new ProxmoxResponseError();
    }
    return this.forNode(entry.node).get(vmid);
  }
}
