import { VMConfigBuilder } from "../qemu/builder.js";
import type { CPUConfig } from "../qemu/builder.js";
import { LXCConfigBuilder } from "../lxc/configuration.js";
import type { LXCConfig } from "../lxc/configuration.js";
import type { LXCNetwork, LXCVolume } from "../lxc/devices.js";
import type { LXCCloneOptions } from "../lxc/container.js";
import type { NativeCloudInitConfig } from "../cloud-init/types.js";
import { serializeNative } from "../cloud-init/native.js";
import {
  validateVMProvisioning,
  validateLXCProvisioning,
} from "./workflows.js";
import type { VMConfig } from "../qemu/types.js";
import { serializeConfig } from "../qemu/configuration.js";
import { validateVmid } from "../../shared/data.js";
import { throwValidationError } from "../../errors.js";
import type { VMProvisioningPlan, LXCProvisioningPlan } from "./types.js";
/** Immutable-input builder; native config validation occurs before execution is created. */
export class VMProvisioningBuilder {
  private source: number | undefined;
  private target: number | undefined;
  private config: VMConfig = {};
  private startup = false;
  private cloneOptions: NonNullable<VMProvisioningPlan["clone"]> = {};
  private extras: Pick<
    VMProvisioningPlan,
    | "disks"
    | "cloudInit"
    | "cloudInitDrive"
    | "firewall"
    | "readiness"
    | "allowUserDataReplacement"
  > = {};
  /** Sets the VM name using the existing validated VM builder. */
  name(value: string): this {
    return this.configure(new VMConfigBuilder().name(value).build());
  }
  /** Configures CPU allocation/model using the authoritative existing builder. */
  cpu(value: CPUConfig): this {
    return this.configure(new VMConfigBuilder().cpu(value).build());
  }
  /** Sets configured memory in MiB. */
  memory(value: number): this {
    return this.configure(new VMConfigBuilder().memory(value).build());
  }
  /** Sets native balloon target in MiB; zero disables ballooning. */
  balloon(value: number): this {
    return this.configure(new VMConfigBuilder().balloon(value).build());
  }
  /** Sets explicit clone copy/storage/pool options without selecting another target node. */
  cloning(options: NonNullable<VMProvisioningPlan["clone"]>): this {
    this.cloneOptions = structuredClone(options);
    return this;
  }
  /** Explicit full/linked clone mode; absence preserves upstream semantics. */
  full(enabled: boolean): this {
    if (typeof enabled !== "boolean") {
      throwValidationError("parameters", "type");
    }
    this.cloneOptions.full = enabled;
    return this;
  }
  /** Selects native clone destination storage; backend compatibility remains native. */
  storage(id: string): this {
    if (typeof id !== "string" || !/^[a-z][a-z0-9_-]*$/i.test(id)) {
      throwValidationError("parameters", "format");
    }
    this.cloneOptions.storage = id;
    return this;
  }
  /** Sets native pool membership during clone. */
  pool(id: string): this {
    if (typeof id !== "string" || !id) {
      throwValidationError("parameters", "format");
    }
    this.cloneOptions.pool = id;
    return this;
  }
  /** Adds an explicit absolute disk capacity stage; no implicit shrink or guest filesystem changes. */
  diskSize(
    slot: import("../qemu/device-types.js").DiskId,
    size: import("../qemu/units.js").StorageSize,
  ): this {
    this.extras.disks = [...(this.extras.disks ?? []), { slot, size }];
    return this;
  }
  /** Sets typed native networking using the existing VM interface serializer. */
  interface(entry: import("../qemu/device-types.js").NetworkEntry): this {
    return this.configure(new VMConfigBuilder().interface(entry).build());
  }
  /** Sets native guest initialization; SSH keys and IPv4/IPv6 use existing Cloud-Init types. */
  cloudInit(
    config: NativeCloudInitConfig,
    allowUserDataReplacement = false,
  ): this {
    serializeNative(config);
    this.extras.cloudInit = structuredClone(config);
    this.extras.allowUserDataReplacement = allowUserDataReplacement;
    return this;
  }
  /** Explicitly attaches a new Cloud-Init drive to a vacant native slot. */
  cloudInitDrive(
    slot: import("../qemu/device-types.js").DiskId,
    storage: string,
  ): this {
    this.extras.cloudInitDrive = { slot, storage };
    return this;
  }
  /** Adds explicit native firewall definitions, never implicit global firewall activation. */
  firewall(rules: NonNullable<VMProvisioningPlan["firewall"]>): this {
    this.extras.firewall = structuredClone(rules);
    return this;
  }
  /** Requests native Guest Agent readiness after separately authorized startup. */
  readiness(options: NonNullable<VMProvisioningPlan["readiness"]> = {}): this {
    this.extras.readiness = structuredClone(options);
    return this;
  }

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
    const plan: VMProvisioningPlan = {
      template: this.source,
      vmid: this.target,
      config: structuredClone(this.config),
      start: this.startup,
      ...(Object.keys(this.cloneOptions).length
        ? { clone: structuredClone(this.cloneOptions) }
        : {}),
      ...structuredClone(this.extras),
    };
    validateVMProvisioning(plan);
    return plan;
  }
}

/** Native LXC-specific provisioning builder; never assumes Cloud-Init or QEMU Guest Agent support. */
export class LXCProvisioningBuilder {
  private target: number | undefined;
  private templateVolume: string | undefined;
  private source:
    | {
        /** Explicit source container ID. */ vmid: number;
        /** Native clone controls. */ options?: Omit<
          LXCCloneOptions,
          "signal" | "target"
        >;
      }
    | undefined;
  private config: LXCConfig = {};
  private startup = false;
  private placement: {
    /** Destination storage. */ storage?: string;
    /** Native resource pool. */ pool?: string;
  } = {};
  /** Selects an explicit new container ID without reserving it. */
  vmid(vmid: number): this {
    validateVmid(vmid);
    this.target = vmid;
    return this;
  }
  /** Selects a native template archive; no download is performed. */
  template(volume: string): this {
    if (typeof volume !== "string" || !volume) {
      throwValidationError("parameters", "format");
    }
    this.templateVolume = volume;
    this.source = undefined;
    return this;
  }
  /** Selects native cloning instead of template extraction, preserving full/linked options. */
  clone(
    vmid: number,
    options: Omit<LXCCloneOptions, "signal" | "target"> = {},
  ): this {
    validateVmid(vmid);
    this.source = { vmid, options: structuredClone(options) };
    this.templateVolume = undefined;
    return this;
  }
  /** Merges native container-specific configuration defensively. */
  configure(config: LXCConfig): this {
    this.config = LXCConfigBuilder.from({ ...this.config, ...config }).build();
    return this;
  }
  /** Sets hostname using the existing validated container builder. */
  hostname(value: string): this {
    return this.configure(new LXCConfigBuilder().hostname(value).build());
  }
  /** Sets cgroup/native configured RAM MiB. */
  memory(value: number): this {
    return this.configure(new LXCConfigBuilder().memory(value).build());
  }
  /** Sets swap MiB; zero is preserved. */
  swap(value: number): this {
    return this.configure(new LXCConfigBuilder().swap(value).build());
  }
  /** Sets configured CPU cores. */
  cores(value: number): this {
    return this.configure(new LXCConfigBuilder().cores(value).build());
  }
  /** Explicitly sets user namespace isolation. */
  unprivileged(value: boolean): this {
    return this.configure(new LXCConfigBuilder().unprivileged(value).build());
  }
  /** Sets root storage through the shared native LXC volume serializer. */
  rootfs(value: string | LXCVolume): this {
    return this.configure(new LXCConfigBuilder().rootfs(value).build());
  }
  /** Configures a native mount point without modifying host mounts or kernel state. */
  mount(index: number, value: string | LXCVolume): this {
    this.config = LXCConfigBuilder.from(this.config)
      .mount(index, value)
      .build();
    return this;
  }
  /** Sets native container networking, including typed IPv4/IPv6/VLAN/DNS semantics. */
  interface(index: number, value: string | LXCNetwork): this {
    this.config = LXCConfigBuilder.from(this.config)
      .interface(index, value)
      .build();
    return this;
  }
  /** Sets native supported container features through the existing builder. */
  features(value: Parameters<LXCConfigBuilder["features"]>[0]): this {
    return this.configure(new LXCConfigBuilder().features(value).build());
  }
  /** Sets native template/clone storage. */
  storage(id: string): this {
    if (typeof id !== "string" || !/^[a-z][a-z0-9_-]*$/i.test(id)) {
      throwValidationError("parameters", "format");
    }
    this.placement.storage = id;
    return this;
  }
  /** Sets native pool membership during creation or cloning. */
  pool(id: string): this {
    if (typeof id !== "string" || !id) {
      throwValidationError("parameters", "format");
    }
    this.placement.pool = id;
    return this;
  }
  /** Authorizes startup explicitly, separately from creation. */
  start(enabled: boolean): this {
    if (typeof enabled !== "boolean") {
      throwValidationError("parameters", "type");
    }
    this.startup = enabled;
    return this;
  }
  /** Produces a validated independent native plan; construction/build has no network or file I/O. */
  build(): LXCProvisioningPlan {
    if (this.target === undefined) {
      throwValidationError("parameters", "required");
    }
    const plan: LXCProvisioningPlan = {
      vmid: this.target,
      config: structuredClone(this.config),
      start: this.startup,
      ...(this.source
        ? {
            clone: {
              ...structuredClone(this.source),
              options: { ...this.source.options, ...this.placement },
            },
          }
        : {
            create: {
              ostemplate: this.templateVolume ?? "",
              ...this.placement,
            },
          }),
    };
    validateLXCProvisioning(plan);
    return plan;
  }
}
