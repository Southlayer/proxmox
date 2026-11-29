import { serializeLXCNetwork, serializeLXCVolume } from "./devices.js";
import type { LXCNetwork, LXCVolume } from "./devices.js";
import { isIP } from "node:net";
import { propertyString } from "../qemu/devices.js";
import { throwValidationError } from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import { requireRecord } from "../../core/validation.js";

/** Native container configuration, distinct from QEMU device configuration. */
export interface LXCConfig {
  /** Container DNS hostname. */ hostname?: string;
  /** Memory limit in MiB, minimum 16. */ memory?: number;
  /** Swap allowance in MiB; zero disables swap. */ swap?: number;
  /** Assigned cores, 1–8192. */ cores?: number;
  /** CPU time limit; zero means unlimited. */ cpulimit?: number;
  /** Native scheduler weight, clamped by the host cgroup version. */ cpuunits?: number;
  /** User namespace isolation; creation defaults should be explicit. */ unprivileged?: boolean;
  /** Start at host boot. */ onboot?: boolean;
  /** Native startup order/up/down compound. */ startup?: string;
  /** Container description. */ description?: string;
  /** Native nameserver list. */ nameserver?: string;
  /** Native DNS search domains. */ searchdomain?: string;
  /** Native feature compound; privileged features require additional permissions. */ features?: string;
  /** Root volume or explicit native allocation compound. */ rootfs?: string;
  /** Native mp0–mp255 compounds, including guest mount path. */ mounts?: Readonly<
    Record<string, string>
  >;
  /** Native net0–net9 compounds. */ interfaces?: Readonly<
    Record<string, string>
  >;
}
/** Serializes a defensive native snapshot; rejects unknown fields and invalid slot identifiers. */
export function serializeLXC(
  config: LXCConfig,
): Record<string, string | number | boolean> {
  requireRecord(config, "parameters");
  const { mounts, interfaces, ...scalars } = config;
  const result = operationParameters(
    scalars,
    {
      hostname: "string",
      memory: "integer",
      swap: "integer",
      cores: "integer",
      cpulimit: "number",
      cpuunits: "integer",
      unprivileged: "boolean",
      onboot: "boolean",
      startup: "string",
      description: "string",
      nameserver: "string",
      searchdomain: "string",
      features: "string",
      rootfs: "string",
    },
    false,
  );
  if (
    (typeof result.memory === "number" && result.memory < 16) ||
    (typeof result.cores === "number" &&
      (result.cores < 1 || result.cores > 8192)) ||
    (typeof result.cpulimit === "number" && result.cpulimit > 8192) ||
    (typeof result.cpuunits === "number" && result.cpuunits > 500000)
  ) {
    throwValidationError("parameters", "range");
  }
  addSlots(result, mounts, "mp", 255);
  addSlots(result, interfaces, "net", 9);
  return result;
}
/** Copies validated native compound slots without retaining mutable caller maps. */
function addSlots(
  result: Record<string, string | number | boolean>,
  slots: unknown,
  prefix: string,
  maximum: number,
): void {
  if (slots === undefined) {
    return;
  }
  if (!slots || typeof slots !== "object" || Array.isArray(slots)) {
    throwValidationError("parameters", "type");
  }
  for (const [key, value] of Object.entries(slots)) {
    const suffix = key.slice(prefix.length);
    if (
      !key.startsWith(prefix) ||
      !/^(0|[1-9]\d*)$/.test(suffix) ||
      Number(suffix) > maximum ||
      typeof value !== "string" ||
      !value.trim()
    ) {
      throwValidationError("parameters", "format");
    }
    result[key] = value;
  }
}
/** Converts validated native scalar data back to a typed configuration snapshot. */
export function snapshotLXC(config: LXCConfig): LXCConfig {
  serializeLXC(config);
  return {
    ...config,
    ...(config.mounts ? { mounts: { ...config.mounts } } : {}),
    ...(config.interfaces ? { interfaces: { ...config.interfaces } } : {}),
  };
}
/** In-memory container builder; build never performs I/O and returns an independent snapshot. */
export class LXCConfigBuilder {
  private config: LXCConfig;
  /** Copies an optional preset without mutating it. */
  constructor(config: LXCConfig = {}) {
    this.config = snapshotLXC(config);
  }
  /** Creates an independent builder from a preset. */
  static from(config: LXCConfig): LXCConfigBuilder {
    return new LXCConfigBuilder(config);
  }
  /** Merges a validated configuration patch; slot maps replace the corresponding preset maps. */
  configure(config: LXCConfig): this {
    this.config = snapshotLXC({ ...this.config, ...config });
    return this;
  }
  /** Sets the container hostname. */
  hostname(value: string): this {
    return this.configure({ hostname: value });
  }
  /** Sets memory in MiB. */
  memory(value: number): this {
    return this.configure({ memory: value });
  }
  /** Sets swap in MiB; preserves zero. */
  swap(value: number): this {
    return this.configure({ swap: value });
  }
  /** Sets the native core allocation. */
  cores(value: number): this {
    return this.configure({ cores: value });
  }
  /** Sets user namespace isolation; changing an existing container remains subject to native restrictions. */
  unprivileged(value: boolean): this {
    return this.configure({ unprivileged: value });
  }
  /** Sets root filesystem storage using an explicit native compound. */
  rootfs(value: string | LXCVolume): this {
    return this.configure({
      rootfs:
        typeof value === "string" ? value : serializeLXCVolume(value, true),
    });
  }
  /** Sets a native network interface compound including name, IP and optional bridge/VLAN. */
  interface(index: number, value: string | LXCNetwork): this {
    return this.configure({
      interfaces: {
        ...this.config.interfaces,
        [`net${index}`]:
          typeof value === "string" ? value : serializeLXCNetwork(value),
      },
    });
  }
  /** Sets a native mount compound; bind mounts require privileged host access. */
  mount(index: number, value: string | LXCVolume): this {
    return this.configure({
      mounts: {
        ...this.config.mounts,
        [`mp${index}`]:
          typeof value === "string" ? value : serializeLXCVolume(value),
      },
    });
  }
  /** Configures explicit native resolver IPs and optional search domains. */
  dns(nameservers: readonly string[], searchdomain?: string): this {
    if (
      !Array.isArray(nameservers) ||
      !nameservers.length ||
      nameservers.some(
        (address) => typeof address !== "string" || !isIP(address),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    return this.configure({
      nameserver: nameservers.join(" "),
      ...(searchdomain === undefined ? {} : { searchdomain }),
    });
  }
  /** Configures native startup order and delays in seconds. */
  startup(config: {
    /** Native order. */ order?: number;
    /** Delay after start, seconds. */ up?: number;
    /** Shutdown grace, seconds. */ down?: number;
  }): this {
    return this.configure({
      startup: propertyString(
        operationParameters(
          config,
          { order: "integer", up: "integer", down: "integer" },
          false,
        ),
      ),
    });
  }
  /** Sets native CPU time limit; zero means unlimited. */
  cpuLimit(value: number): this {
    return this.configure({ cpulimit: value });
  }
  /** Sets native CPU scheduler weight; upstream cgroup clamping remains authoritative. */
  cpuUnits(value: number): this {
    return this.configure({ cpuunits: value });
  }
  /** Sets explicit native feature flags; no host feature preparation occurs. */
  features(config: {
    /** Nested container support. */ nesting?: boolean;
    /** Unprivileged keyctl support. */ keyctl?: boolean;
    /** FUSE support. */ fuse?: boolean;
    /** Native mknod permission. */ mknod?: boolean;
    /** Writable sysfs policy. */ force_rw_sys?: boolean;
  }): this {
    return this.configure({
      features: propertyString(
        operationParameters(
          config,
          {
            nesting: "boolean",
            keyctl: "boolean",
            fuse: "boolean",
            mknod: "boolean",
            force_rw_sys: "boolean",
          },
          false,
        ),
      ),
    });
  }
  /** Returns a fresh snapshot without file or network I/O. */
  build(): LXCConfig {
    return snapshotLXC(this.config);
  }
}
