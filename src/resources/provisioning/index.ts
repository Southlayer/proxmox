/** Explicit provisioning plans and local stage execution. @module @southlayer/proxmox/provisioning */
import type { Qemu } from "../qemu/collection.js";
import type { LXC } from "../lxc/collection.js";
import type { VMConfig, CloneOptions } from "../qemu/types.js";
import type { LXCConfig } from "../lxc/configuration.js";
import type { LXCCreateOptions } from "../lxc/collection.js";
import { serializeConfig } from "../qemu/configuration.js";
import { serializeLXC } from "../lxc/configuration.js";
import { validateVmid } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import { ProvisioningExecution } from "./execution.js";
export { ProvisioningExecution } from "./execution.js";
export type { ProvisioningStep, ProvisioningStage } from "./execution.js";
/** Side-effect-free QEMU clone/configuration/start plan. */
export interface VMProvisioningPlan {
  /** Same-node source template VMID. */ template: number;
  /** Explicit new VMID. */ vmid: number;
  /** Typed desired hardware/network configuration. */ config: VMConfig;
  /** Explicit clone options excluding generated identity and cross-node target. */ clone?: Omit<
    CloneOptions,
    "newid" | "target" | "signal"
  >;
  /** Start only when explicitly true. */ start?: boolean;
}
/** Side-effect-free LXC template creation plan; no QEMU Guest Agent/Cloud-Init assumptions. */
export interface LXCProvisioningPlan {
  /** New container VMID. */ vmid: number;
  /** Native LXC configuration snapshot. */ config: LXCConfig;
  /** Explicit native template/storage/pool/password options. */ create: LXCCreateOptions;
  /** Start only when explicitly true. */ start?: boolean;
}
/** Immutable-input builder; native config validation occurs before execution is created. */
export class VMProvisioningBuilder {
  private source: number | undefined;
  private target: number | undefined;
  private config: VMConfig = {};
  private startup = false;
  /** Selects an explicit same-node template. */
  template(vmid: number): this {
    validateVmid(vmid);
    this.source = vmid;
    return this;
  }
  /** Selects a VMID without reserving it. */
  vmid(vmid: number): this {
    validateVmid(vmid);
    this.target = vmid;
    return this;
  }
  /** Merges typed native configuration defensively. */
  configure(config: VMConfig): this {
    serializeConfig(config);
    this.config = structuredClone({ ...this.config, ...config });
    return this;
  }
  /** Explicitly authorizes startup after clone/configuration completion. */
  start(enabled: boolean): this {
    if (typeof enabled !== "boolean") {
      throwValidationError("parameters", "type");
    }
    this.startup = enabled;
    return this;
  }
  /** Returns a validated local snapshot with no network activity. */
  build(): VMProvisioningPlan {
    if (
      this.source === undefined ||
      this.target === undefined ||
      this.source === this.target
    ) {
      throwValidationError("parameters", "format");
    }
    return {
      template: this.source,
      vmid: this.target,
      config: structuredClone(this.config),
      start: this.startup,
    };
  }
}
/** Creates a finite clone/configure/start execution; tasks are awaited before dependent writes. */
export function provisionVM(
  qemu: Qemu,
  plan: VMProvisioningPlan,
): ProvisioningExecution {
  validateVmid(plan.vmid);
  validateVmid(plan.template);
  serializeConfig(plan.config);
  if (
    plan.vmid === plan.template ||
    (plan.start !== undefined && typeof plan.start !== "boolean")
  ) {
    throwValidationError("parameters", "format");
  }
  operationParameters(
    plan.clone ?? {},
    {
      name: "string",
      description: "string",
      full: "boolean",
      storage: "string",
      pool: "string",
      snapname: "string",
      format: ["raw", "qcow2", "vmdk"],
      bwlimit: "integer",
    },
    false,
  );
  const snapshot = structuredClone(plan);
  const target = qemu.get(snapshot.vmid);
  return new ProvisioningExecution([
    {
      id: "preflight",
      run: async (options) => {
        const source = await qemu
          .get(snapshot.template)
          .config.desired(options);
        if (source.raw.template !== 1 && source.raw.template !== true) {
          throwValidationError("parameters", "format");
        }
        if (
          (await qemu.list(options)).some((vm) => vm.vmid === snapshot.vmid)
        ) {
          throwValidationError("parameters", "format");
        }
      },
    },
    {
      id: "clone",
      run: async (options) => {
        const task = await qemu
          .get(snapshot.template)
          .clone({ ...snapshot.clone, newid: snapshot.vmid, ...options });
        await task.wait(options);
      },
    },
    {
      id: "configure",
      run: async (options) => {
        const task = await target.configure(snapshot.config, options);
        if (task) {
          await task.wait(options);
        }
      },
    },
    ...(snapshot.start
      ? [
          {
            id: "start",
            run: async (
              options: import("../../shared/data.js").ReadOptions,
            ) => {
              const task = await target.start(options);
              await task.wait(options);
            },
          },
        ]
      : []),
  ]);
}
/** Creates a finite LXC create/start execution without hidden cleanup on failure. */
export function provisionLXC(
  lxc: LXC,
  plan: LXCProvisioningPlan,
): ProvisioningExecution {
  validateVmid(plan.vmid);
  serializeLXC(plan.config);
  if (plan.start !== undefined && typeof plan.start !== "boolean") {
    throwValidationError("parameters", "type");
  }
  const snapshot = structuredClone(plan);
  return new ProvisioningExecution([
    {
      id: "preflight",
      run: async (options) => {
        if (
          (await lxc.list(options)).some(
            (container) => container.vmid === snapshot.vmid,
          )
        ) {
          throwValidationError("parameters", "format");
        }
      },
    },
    {
      id: "create",
      run: async (options) => {
        const task = await lxc.create(snapshot.vmid, snapshot.config, {
          ...snapshot.create,
          ...options,
        });
        await task.wait(options);
      },
    },
    ...(snapshot.start
      ? [
          {
            id: "start",
            run: async (
              options: import("../../shared/data.js").ReadOptions,
            ) => {
              const task = await lxc.get(snapshot.vmid).start(options);
              await task.wait(options);
            },
          },
        ]
      : []),
  ]);
}
