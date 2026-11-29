import type { VMConfig, CloneOptions } from "../qemu/types.js";
import type { LXCConfig } from "../lxc/configuration.js";
import type { LXCCreateOptions } from "../lxc/collection.js";
/** Side-effect-free QEMU clone/configuration/start plan. */
export interface VMProvisioningPlan {
  /** Same-node source template VMID. */ template: number;
  /** Explicit new VMID. */ vmid: number;
  /** Typed desired hardware/network configuration. */ config: VMConfig;
  /** Explicit clone options excluding generated identity and cross-node target. */ clone?: Omit<
    CloneOptions,
    "newid" | "target" | "signal"
  >;
  /** Stable run ID for explicit checkpoint reconstruction. */ executionId?: string;
  /** Absolute disk growth targets; no implicit partition/filesystem resizing. */ disks?: readonly {
    /** Attached native slot. */ slot: import("../qemu/device-types.js").DiskId;
    /** Absolute capacity. */ size: import("../qemu/units.js").StorageSize;
  }[];
  /** Typed native Cloud-Init fields; custom references require explicit replacement consent below. */ cloudInit?: import("../cloud-init/types.js").NativeCloudInitConfig;
  /** Explicit consent for custom user-data replacement. */ allowUserDataReplacement?: boolean;
  /** Explicit vacant Cloud-Init drive allocation. */ cloudInitDrive?: {
    /** Native disk slot. */ slot: import("../qemu/device-types.js").DiskId;
    /** Native destination storage. */ storage: string;
  };
  /** Native firewall rules in desired final order; creation never activates firewall globally. */ firewall?: readonly import("../firewall/types.js").FirewallRuleConfiguration[];
  /** Explicit Guest Agent readiness wait after startup; no Cloud-Init/application-ready inference. */ readiness?: Omit<
    import("../guest-agent/polling.js").GuestWaitOptions,
    "signal"
  >;
  /** Start only when explicitly true. */ start?: boolean;
}
/** Side-effect-free LXC template creation plan; no QEMU Guest Agent/Cloud-Init assumptions. */
export interface LXCProvisioningPlan {
  /** Stable run ID for explicit checkpoint reconstruction. */ executionId?: string;
  /** New container VMID. */ vmid: number;
  /** Native LXC configuration snapshot. */ config: LXCConfig;
  /** Explicit native template/storage/pool/password options; choose create or clone. */ create?: Omit<
    LXCCreateOptions,
    "signal"
  >;
  /** Explicit native source container clone, mutually exclusive with create. */ clone?: {
    /** Source VMID on this node. */ vmid: number;
    /** Explicit full/linked copy, pool and storage options. */ options?: Omit<
      import("../lxc/container.js").LXCCloneOptions,
      "signal" | "target"
    >;
  };
  /** Start only when explicitly true. */ start?: boolean;
}
