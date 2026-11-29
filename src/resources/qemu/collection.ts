import { provisionVM } from "../provisioning/index.js";
import type { VMProvisioningPlan } from "../provisioning/index.js";
import { restoreVirtualMachine } from "./restore.js";
import type { RestoreVMConfiguration } from "./restore.js";
import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { Cluster } from "../cluster/cluster.js";
import {
  responseArray,
  validateNodeName,
  validateVmid,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { ProxmoxResponseError } from "../../errors.js";
import { VirtualMachine, parseVMStatus } from "./virtual-machine.js";
import { operationParameters, taskResponse } from "./requests.js";
import { serializeConfig } from "./configuration.js";
import type { VMStatus, VMConfig, CreateVMOptions } from "./types.js";

/** Node-local virtual machine collection; all handles are synchronous and inert. */
export class Qemu {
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
  provision(plan: VMProvisioningPlan) {
    return provisionVM(this, plan);
  }

  /** Explicitly restores a backup to this node. Never starts the guest or overwrites without overwrite:true.
   * @param config - Target VMID, qualified backup volume and native placement settings.
   * @param options - Local cancellation; remote restore may continue after cancellation.
   * @returns Native restore task; successful task completion does not certify backup integrity.
   */
  restore(
    config: RestoreVMConfiguration,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    return restoreVirtualMachine(
      this.raw,
      this.tasks,
      this.node,
      config,
      options,
    );
  }

  /** Composes existing native/task access without network activity or polling. */
  constructor(
    private readonly raw: RawApi,
    private readonly node: string,
    private readonly tasks: () => Tasks,
  ) {
    validateNodeName(node);
  }
  /** Lists visible VMs on this node; requires VM.Audit per VM. */
  async list(options: ReadOptions = {}): Promise<VMStatus[]> {
    operationParameters(options, {});
    return responseArray(
      await this.raw.get(["nodes", this.node, "qemu"], options),
      parseVMStatus,
    );
  }
  /** Creates an inert VM handle without proving remote existence. */
  get(vmid: number): VirtualMachine {
    validateVmid(vmid);
    return new VirtualMachine({
      raw: this.raw,
      node: this.node,
      vmid,
      tasks: this.tasks,
    });
  }
  /**
   * Creates a VM without implicit start/overwrite. May allocate disks/network resources.
   * @param vmid - Explicit destination ID; allocation is not an atomic reservation.
   * @param config - Typed native configuration or a builder snapshot.
   * @param options - Pool/storage placement and local cancellation.
   * @returns Native create task; requires VM.Allocate and relevant storage/network privileges.
   */
  async create(
    vmid: number,
    config: VMConfig = {},
    options: CreateVMOptions = {},
  ): Promise<ProxmoxTask> {
    validateVmid(vmid);
    const parameters = {
      ...serializeConfig(config),
      ...operationParameters(options, { pool: "string", storage: "string" }),
      vmid,
    };
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.post(["nodes", this.node, "qemu"], {
        ...options,
        parameters,
      }),
    );
  }
}
/** Fresh cluster-wide QEMU discovery; never caches node placement across migrations. */
export class ClusterQemu {
  /** Stores lazy resolvers; construction does not instantiate network sessions or resources. */
  constructor(
    private readonly cluster: () => Cluster,
    private readonly forNode: (node: string) => Qemu,
  ) {}
  /** Lists only visible QEMU resources, excluding LXC entries. */
  async list(
    options: ReadOptions = {},
  ): Promise<import("../cluster/types.js").ClusterResource[]> {
    operationParameters(options, {});
    return (await this.cluster().resources({ ...options, type: "vm" })).filter(
      (entry) => entry.type === "qemu",
    );
  }
  /**
   * Resolves a current node on demand; undefined means absent from ACL-filtered discovery.
   * Saved handles can stale after migration; call find again to resolve their location.
   */
  async find(
    vmid: number,
    options: ReadOptions = {},
  ): Promise<VirtualMachine | undefined> {
    validateVmid(vmid);
    const entry = (await this.list(options)).find(
      (resource) => resource.vmid === vmid,
    );
    if (!entry) {
      return undefined;
    }
    if (!entry.node) {
      throw new ProxmoxResponseError();
    }
    return this.forNode(entry.node).get(vmid);
  }
}
