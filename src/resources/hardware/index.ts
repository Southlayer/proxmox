/** Native device discovery and mapping. @module @southlayer/proxmox/hardware */
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseArray,
  responseObject,
  validateNodeName,
} from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import type { Parameters } from "../../core/transport.js";
export { VMPassthrough, serializePCI, serializeUSB } from "./passthrough.js";
export type { PCIPassthrough, USBPassthrough } from "./passthrough.js";
/** Native logical hardware mapping definitions. */
export interface HardwareMappingConfig {
  /** Native per-node compounds encoded as repeated map keys. */ map?: readonly string[];
  /** Mapping description. */ description?: string;
  /** PCI-only mediated capability flag, not host setup. */ mdev?: boolean;
  /** PCI-only native live migration capability declaration, not a compatibility guarantee. */ "live-migration-capable"?: boolean;
}
/** Cluster logical hardware mappings with explicit type and native digest updates. */
export class HardwareMappings {
  /** Retains inert collection scope. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly kind: "pci" | "usb",
  ) {}
  /** Lists ACL-visible mappings, optionally asking native validation for a node. */
  async list(
    options: ReadOptions & {
      /** Native check-node diagnostics. */ "check-node"?: string;
    } = {},
  ): Promise<Record<string, unknown>[]> {
    const parameters = operationParameters(options, { "check-node": "string" });
    return responseArray(
      await this.raw.get(["cluster", "mapping", this.kind], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters,
      }),
      responseObject,
    );
  }
  /** Reads a native mapping and digest; requires mapping audit/use/modify permissions. */
  async info(
    id: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    mappingId(id);
    return responseObject(
      await this.raw.get(["cluster", "mapping", this.kind, id], options),
    );
  }
  /** Creates a mapping definition; requires Mapping.Modify and does not bind hardware automatically. */
  create(
    id: string,
    config: HardwareMappingConfig,
    options: ReadOptions = {},
  ): Promise<unknown> {
    mappingId(id);
    const parameters = this.parameters(config);
    if (!config.map?.length) {
      throwValidationError("parameters", "required");
    }
    return this.raw.post(["cluster", "mapping", this.kind], {
      ...options,
      parameters: { ...parameters, id },
    });
  }
  /** Updates native mapping definitions with optional optimistic digest protection. */
  configure(
    id: string,
    config: HardwareMappingConfig,
    options: ReadOptions & {
      /** Native digest. */
      digest?: string;
    } = {},
  ): Promise<unknown> {
    mappingId(id);
    return this.raw.put(["cluster", "mapping", this.kind, id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...this.parameters(config),
        ...operationParameters(options, { digest: "string" }),
      },
    });
  }
  /** Removes only the mapping definition; guest and host hardware are not cleaned up. */
  delete(id: string, options: ReadOptions = {}): Promise<unknown> {
    mappingId(id);
    return this.raw.delete(["cluster", "mapping", this.kind, id], options);
  }
  /** Snapshots repeated native map compounds and prevents USB-only schema collisions. */
  private parameters(config: HardwareMappingConfig): Parameters {
    const { map, ...scalar } = config;
    const rules =
      this.kind === "pci"
        ? ({
            description: "string",
            mdev: "boolean",
            "live-migration-capable": "boolean",
          } as const)
        : ({ description: "string" } as const);
    const parameters: Parameters = operationParameters(scalar, rules, false);
    if (
      map !== undefined &&
      (!Array.isArray(map) ||
        map.some((item) => typeof item !== "string" || !item.trim()))
    ) {
      throwValidationError("parameters", "format");
    }
    return { ...parameters, ...(map ? { map: [...map] } : {}) };
  }
}
/** Node-local hardware observation; no VFIO, kernel or driver setup. */
export class NodeDevices {
  /** Validates an inert node identity. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly node: string,
  ) {
    validateNodeName(node);
  }
  /** Lists native PCI devices with default upstream class filtering. */
  async pci(
    options: ReadOptions & {
      /** Native verbose flag. */ verbose?: boolean;
      /** Explicit class blacklist. */ "pci-class-blacklist"?: string;
    } = {},
  ): Promise<Record<string, unknown>[]> {
    const parameters = operationParameters(options, {
      verbose: "boolean",
      "pci-class-blacklist": "string",
    });
    return responseArray(
      await this.raw.get(["nodes", this.node, "hardware", "pci"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters,
      }),
      responseObject,
    );
  }
  /** Lists native USB device observations. */
  async usb(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["nodes", this.node, "hardware", "usb"], options),
      responseObject,
    );
  }
  /** Reads mediated-device types for a native PCI address or mapping. */
  async mediated(
    id: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>[]> {
    if (
      typeof id !== "string" ||
      !/^(?:(?:[a-f0-9]{4}:)?[a-f0-9]{2}:[a-f0-9]{2}\.[a-f0-9]|[a-z][a-z0-9_-]+)$/i.test(
        id,
      )
    ) {
      throwValidationError("parameters", "format");
    }
    return responseArray(
      await this.raw.get(
        ["nodes", this.node, "hardware", "pci", id, "mdev"],
        options,
      ),
      responseObject,
    );
  }
}
/** Cluster mapping facade; separate from node-local device discovery. */
export class Hardware {
  /** PCI resource mappings. */ readonly pci: HardwareMappings;
  /** USB resource mappings. */ readonly usb: HardwareMappings;
  /** Saves authenticated native access without scanning devices. @internal */
  constructor(raw: RawApi) {
    this.pci = new HardwareMappings(raw, "pci");
    this.usb = new HardwareMappings(raw, "usb");
  }
}
/** Validates logical IDs without accepting path syntax. */
function mappingId(id: string): void {
  if (typeof id !== "string" || !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(id)) {
    throwValidationError("parameters", "format");
  }
}
