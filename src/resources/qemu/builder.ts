import {
  serializePCI,
  serializeUSB,
  passthroughSlot,
} from "../hardware/passthrough.js";
import type {
  PCIPassthrough,
  USBPassthrough,
} from "../hardware/passthrough.js";
import type { Parameters } from "../../core/transport.js";
import { isRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import { serializeConfig, validateDeviceKey } from "./configuration.js";
import { propertyString, serializeDisk, serializeNetwork } from "./devices.js";
import { operationParameters } from "./requests.js";
import type { VMConfig } from "./types.js";
import type { DiskEntry, NetworkEntry } from "./device-types.js";

/** Structured CPU topology; CPU model support depends on node hardware and installed QEMU. */
export interface CPUConfig {
  /** Cores per socket, at least one. */
  cores: number;
  /** Socket count; defaults to one in the builder. */
  sockets?: number;
  /** Native CPU model/property string, such as host or x86-64-v2-AES. */
  type?: string;
}
/** Native startup/shutdown sequencing; seconds, not milliseconds. */
export interface StartupConfig {
  /** Nonnegative relative startup order. */
  order?: number;
  /** Delay in seconds after starting before proceeding to the next guest. */
  up?: number;
  /** Maximum shutdown duration in seconds. */
  down?: number;
}
/** Verified guest agent configuration; enabling it never installs software in the guest. */
export interface GuestAgentConfig {
  /** Enables host/guest QGA communication. */
  enabled: boolean;
  /** Agent transport, usually virtio. */
  type?: "virtio" | "isa";
  /** Trim cloned/moved disks through QGA. */
  fstrim_cloned_disks?: boolean;
  /** Explicit filesystem freeze policy; availability differs on older PVE schemas. */
  "freeze-fs"?: boolean;
}
/** Common CPU configurations; pure value helpers without host feature detection. */
export const cpu = {
  /** Uses the host CPU model; migration compatibility is the application's responsibility. */
  host(cores: number, sockets = 1): CPUConfig {
    const config = { cores, sockets, type: "host" };
    serializeConfig({ cores, sockets, cpu: "host" });
    return config;
  },
};
/**
 * Pure fluent native QEMU config builder. Setters mutate only this builder; build/from
 * defensively snapshot all fields. No I/O, timers, host capability detection or guest reboot.
 * Setters return this builder for chaining and validate atomically; native compounds
 * require application validation when passed as ordinary strings.
 * @throws {ProxmoxValidationError} For invalid units, fields, ranges or native collisions.
 * @example
 * const config = new VMConfigBuilder().name('web-01').cpu(cpu.host(4))
 *   .memory(memory.gib(8)).disk(disk.scsi(0, {storage: 'local-lvm', size: '40G'})).build();
 */
export class VMConfigBuilder {
  private config: VMConfig = {};
  /** Adds a typed PCI/GPU/mediated device definition without host setup. */
  pci(index: number, config: PCIPassthrough): this {
    return this.native({
      [passthroughSlot("pci", index)]: serializePCI(config),
    });
  }
  /** Adds a typed USB assignment/redirection without host setup. */
  usb(index: number, config: USBPassthrough): this {
    return this.native({
      [passthroughSlot("usb", index)]: serializeUSB(config),
    });
  }
  /** Creates an empty pure builder without implicit configuration defaults. */
  constructor() {}
  /** Copies a reusable preset; subsequent changes do not mutate the supplied object. */
  static from(config: VMConfig): VMConfigBuilder {
    serializeConfig(config);
    const builder = new VMConfigBuilder();
    builder.config = { ...config };
    if (config.native !== undefined) {
      builder.config.native = { ...config.native };
    }
    return builder;
  }
  /** Assigns a DNS-style name; upstream enforces DNS rules, SDK rejects invalid separators. */
  name(value: string): this {
    if (
      typeof value !== "string" ||
      !/^(?=.{1,253}$)[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/i.test(value)
    ) {
      throwValidationError("parameters", "format");
    }
    return this.assign({ name: value });
  }
  /** Stores notes verbatim; descriptions may be sensitive and are never automatically logged. */
  description(value: string): this {
    return this.assign({ description: value });
  }
  /** Assigns CPU topology; omitted sockets default to one for this explicit setter. */
  cpu(value: CPUConfig): this {
    const fields = operationParameters(
      value,
      {
        cores: "integer",
        sockets: "integer",
        type: "string",
      },
      false,
    );
    if (typeof fields.cores !== "number") {
      throwValidationError("parameters", "required");
    }
    const config: VMConfig = {
      cores: fields.cores,
      sockets: value.sockets ?? 1,
    };
    if (value.type !== undefined) {
      config.cpu = value.type;
    }
    return this.assign(config);
  }
  /** Sets RAM in exact MiB; memory.gib()/size() provide explicit conversions. Minimum 16 MiB. */
  memory(mib: number): this {
    return this.assign({ memory: mib });
  }
  /** Sets balloon minimum in MiB; zero disables ballooning. Must not exceed configured RAM. */
  balloon(mib: number): this {
    return this.assign({ balloon: mib });
  }
  /** Enables/disables NUMA emulation; explicit false is retained. */
  numa(enabled = true): this {
    return this.assign({ numa: enabled });
  }
  /** Selects legacy SeaBIOS or UEFI OVMF; does not implicitly allocate an EFI vars disk. */
  bios(value: "seabios" | "ovmf"): this {
    return this.assign({ bios: value });
  }
  /** Selects an installed native machine type/property string; no remote support is inferred. */
  machine(value: string): this {
    return this.assign({ machine: value });
  }
  /** Assigns ordered disk/NIC boot slots; duplicates and invalid slots are rejected. */
  bootOrder(...devices: string[]): this {
    if (devices.length === 0 || new Set(devices).size !== devices.length) {
      throwValidationError("parameters", "format");
    }
    for (const device of devices) {
      if (typeof device !== "string") {
        throwValidationError("parameters", "type");
      }
      validateDeviceKey(device, device.startsWith("net"));
    }
    return this.assign({ boot: `order=${devices.join(";")}` });
  }
  /** Assigns one disk slot using the authoritative disk serializer; no allocation occurs here. */
  disk(entry: DiskEntry): this {
    if (!entry || typeof entry !== "object") {
      throwValidationError("parameters", "type");
    }
    return this.assign({ [entry.id]: serializeDisk(entry.id, entry.config) });
  }
  /** Assigns a complete NIC slot; adding it does not implicitly enable a cluster firewall. */
  interface(entry: NetworkEntry): this {
    if (!entry || typeof entry !== "object") {
      throwValidationError("parameters", "type");
    }
    if (!Number.isSafeInteger(entry.index)) {
      throwValidationError("parameters", "type");
    }
    validateDeviceKey(`net${entry.index}`, true);
    return this.assign({
      [`net${entry.index}`]: serializeNetwork(entry.config),
    });
  }
  /** Enables/configures QGA communication only; never installs a guest agent. */
  guestAgent(value: boolean | GuestAgentConfig): this {
    let config: GuestAgentConfig;
    if (typeof value === "boolean") {
      config = { enabled: value };
    } else {
      config = value;
    }
    const fields = operationParameters(
      config,
      {
        enabled: "boolean",
        type: ["virtio", "isa"],
        fstrim_cloned_disks: "boolean",
        "freeze-fs": "boolean",
      },
      false,
    );
    if (typeof fields.enabled !== "boolean") {
      throwValidationError("parameters", "required");
    }
    return this.assign({ agent: propertyString(fields) });
  }
  /** Assigns validated tags in native semicolon form; empty input clears the tag string. */
  tags(...values: string[]): this {
    if (
      values.some(
        (tag) =>
          typeof tag !== "string" || !/^[a-z0-9_][a-z0-9_.+-]*$/i.test(tag),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    return this.assign({ tags: [...new Set(values)].join(";") });
  }
  /** Configures startup/shutdown ordering and delays in seconds. */
  startup(value: StartupConfig): this {
    return this.assign({
      startup: propertyString(
        operationParameters(
          value,
          {
            order: "integer",
            up: "integer",
            down: "integer",
          },
          false,
        ),
      ),
    });
  }
  /** Controls automatic start on node boot; does not start the VM immediately. */
  onBoot(enabled: boolean): this {
    return this.assign({ onboot: enabled });
  }
  /** Selects a verified SCSI controller; no disks are created implicitly. */
  scsiController(value: NonNullable<VMConfig["scsihw"]>): this {
    return this.assign({ scsihw: value });
  }
  /**
   * Merges explicitly unwrapped native scalar options. Duplicate ownership is rejected.
   * Use ordinary typed fields for supported keys; no endpoint/control fields may be injected.
   */
  native(value: Parameters): this {
    if (!isRecord(value)) {
      throwValidationError("parameters", "type");
    }
    const existing = this.config.native ?? {};
    if (Object.keys(value).some((key) => Object.hasOwn(existing, key))) {
      throwValidationError("parameters", "format");
    }
    return this.assign({ native: { ...existing, ...value } });
  }
  /**
   * Returns a defensive snapshot; mutating it never changes this builder or other snapshots.
   * @returns Validated native configuration, including a separate copied native field map.
   * @throws {ProxmoxValidationError} If the current configuration is invalid.
   */
  build(): VMConfig {
    serializeConfig(this.config);
    const result = { ...this.config };
    if (this.config.native !== undefined) {
      result.native = { ...this.config.native };
    }
    return result;
  }
  /** Validates atomically before replacing builder state, leaving it intact after errors. */
  private assign(config: VMConfig): this {
    if (Object.values(config).some((value) => value === undefined)) {
      throwValidationError("parameters", "required");
    }
    const candidate = { ...this.config, ...config };
    serializeConfig(candidate);
    this.config = candidate;
    return this;
  }
}
