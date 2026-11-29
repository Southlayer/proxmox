import { operationParameters } from "../qemu/requests.js";
import type { VmScope } from "../qemu/requests.js";
import { propertyAtom, propertyString } from "../qemu/devices.js";
import {
  configControls,
  vacantSlotOptions,
  writeConfig,
} from "../qemu/config-write.js";
import type { ConfigUpdateOptions } from "../qemu/types.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { throwValidationError } from "../../errors.js";
/** Explicit PCI source/options; hardware preparation is application-owned. */
export interface PCIPassthrough {
  /** Native PCI address or semicolon-separated function list; mutually exclusive with mapping. */ host?: string;
  /** Cluster logical mapping; mutually exclusive with host. */ mapping?: string;
  /** PCIe bus, requiring appropriate Q35 guest configuration. */ pcie?: boolean;
  /** Expose device ROM. */ rombar?: boolean;
  /** GPU VFIO VGA flag; does not configure host drivers. */ "x-vga"?: boolean;
  /** Native mediated-device type. */ mdev?: string;
}
/** Explicit USB source/options. */
export interface USBPassthrough {
  /** Native vendor:product, bus-port path, or spice redirection. */ host?: string;
  /** Cluster logical mapping; mutually exclusive with host. */ mapping?: string;
  /** Native USB3 flag; relevance depends on guest machine version. */ usb3?: boolean;
}
/** Validates the pinned native slot ranges, not misleading older prose limits. */
export function passthroughSlot(kind: "pci" | "usb", index: number): string {
  const maximum = kind === "pci" ? 15 : 13;
  if (!Number.isInteger(index) || index < 0 || index > maximum) {
    throwValidationError("parameters", "range");
  }
  return `${kind === "pci" ? "hostpci" : "usb"}${index}`;
}
/** Serializes one authoritative PCI compound, preserving explicit false. */
export function serializePCI(config: PCIPassthrough): string {
  const parameters = operationParameters(
    config,
    {
      host: "string",
      mapping: "string",
      pcie: "boolean",
      rombar: "boolean",
      "x-vga": "boolean",
      mdev: "string",
    },
    false,
  );
  validateSource(parameters);
  if (
    typeof parameters.host === "string" &&
    !/^(?:[a-f0-9]{4,}:)?[a-f0-9]{2}:[a-f0-9]{2}(?:\.[a-f0-9])?(?:;(?:[a-f0-9]{4,}:)?[a-f0-9]{2}:[a-f0-9]{2}(?:\.[a-f0-9])?)*$/i.test(
      parameters.host,
    )
  ) {
    throwValidationError("parameters", "format");
  }
  if (typeof parameters.mdev === "string" && /[/.:]/.test(parameters.mdev)) {
    throwValidationError("parameters", "format");
  }
  return propertyString(parameters);
}
/** Serializes one authoritative USB compound with native identity/path syntax. */
export function serializeUSB(config: USBPassthrough): string {
  const parameters = operationParameters(
    config,
    { host: "string", mapping: "string", usb3: "boolean" },
    false,
  );
  validateSource(parameters);
  if (
    typeof parameters.host === "string" &&
    !/^(?:(?:0x)?[a-f0-9]{4}:(?:0x)?[a-f0-9]{4}|\d+-\d+(?:\.\d+)*|spice)$/i.test(
      parameters.host,
    )
  ) {
    throwValidationError("parameters", "format");
  }
  return propertyString(parameters);
}
/** Rejects conflicting sources and compound delimiter injection before configuration writes. */
function validateSource(
  parameters: Record<string, string | number | boolean>,
): void {
  if ((parameters.host === undefined) === (parameters.mapping === undefined)) {
    throwValidationError("parameters", "required");
  }
  for (const value of Object.values(parameters)) {
    if (typeof value === "string") {
      propertyAtom(value);
    }
  }
  if (
    typeof parameters.mapping === "string" &&
    !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(parameters.mapping)
  ) {
    throwValidationError("parameters", "format");
  }
}
/** QEMU device attachment/removal; no host setup, reboot, driver changes or resource reservation. */
export class VMPassthrough {
  /** Captures the existing shared VM scope. @internal */
  constructor(private readonly scope: VmScope) {}
  /** Attaches PCI only to a vacant slot using a digest-protected config update. */
  async attachPCI(
    index: number,
    config: PCIPassthrough,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    const key = passthroughSlot("pci", index);
    const value = serializePCI(config);
    return writeConfig(
      this.scope,
      { [key]: value },
      await vacantSlotOptions(this.scope, key, options),
    );
  }
  /** Attaches USB only to a vacant slot using the existing native config/task workflow. */
  async attachUSB(
    index: number,
    config: USBPassthrough,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    const key = passthroughSlot("usb", index);
    const value = serializeUSB(config);
    return writeConfig(
      this.scope,
      { [key]: value },
      await vacantSlotOptions(this.scope, key, options),
    );
  }
  /** Detaches a guest PCI assignment, never removes a host device/mapping. */
  removePCI(
    index: number,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    configControls(options);
    return writeConfig(
      this.scope,
      { delete: passthroughSlot("pci", index) },
      options,
    );
  }
  /** Detaches a guest USB assignment, never removes a host device/mapping. */
  removeUSB(
    index: number,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    configControls(options);
    return writeConfig(
      this.scope,
      { delete: passthroughSlot("usb", index) },
      options,
    );
  }
}
