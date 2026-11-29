import { isIP } from "node:net";
import { operationParameters } from "../qemu/requests.js";
import { propertyAtom, propertyString } from "../qemu/devices.js";
import { storageBytes } from "../qemu/units.js";
import type { StorageSize } from "../qemu/units.js";
import { throwValidationError } from "../../errors.js";
/** Typed native container veth configuration; no network/host application is implicit. */
export interface LXCNetwork {
  /** Guest-visible interface name. */ name: string;
  /** Host bridge or VNet. */ bridge?: string;
  /** Static CIDR, dhcp or manual. */ ipv4?: string;
  /** IPv4 gateway address. */ gateway4?: string;
  /** Static CIDR, auto, dhcp or manual. */ ipv6?: string;
  /** IPv6 gateway address. */ gateway6?: string;
  /** Explicit MAC address. */ mac?: string;
  /** VLAN tag 1–4094. */ tag?: number;
  /** MTU 64–65535 bytes. */ mtu?: number;
  /** Enable native guest firewall for this interface. */ firewall?: boolean;
  /** Disconnect this link explicitly. */ linkDown?: boolean;
  /** Native interface rate limit in megabytes/second. */ rate?: number;
}
/** Volume/allocation and mount flags; bind/device mounts remain explicit native volume paths. */
export interface LXCVolume {
  /** Existing native volume or trusted remote bind/device path. */ volume?: string;
  /** Allocation storage ID; requires size and excludes volume. */ storage?: string;
  /** New allocation size; high-level helper requires whole GiB. */ size?: StorageSize;
  /** Guest mount path for mpN; absent for rootfs. */ path?: string;
  /** Include volume mount in backup (mpN only). */ backup?: boolean;
  /** Read-only mount. */ readOnly?: boolean;
  /** Native replication participation. */ replicate?: boolean;
  /** Enable filesystem ACLs. */ acl?: boolean;
  /** Enable native filesystem quotas where supported. */ quota?: boolean;
}
/** Serializes one authoritative veth compound and validates protocol-specific values. */
export function serializeLXCNetwork(config: LXCNetwork): string {
  const parameters = operationParameters(
    config,
    {
      name: "string",
      bridge: "string",
      ipv4: "string",
      gateway4: "string",
      ipv6: "string",
      gateway6: "string",
      mac: "string",
      tag: "integer",
      mtu: "integer",
      firewall: "boolean",
      linkDown: "boolean",
      rate: "number",
    },
    false,
  );
  if (
    typeof parameters.name !== "string" ||
    !/^[\w.-]+$/.test(parameters.name)
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    parameters.tag !== undefined &&
    (Number(parameters.tag) < 1 || Number(parameters.tag) > 4094)
  ) {
    throwValidationError("parameters", "range");
  }
  if (
    parameters.mtu !== undefined &&
    (Number(parameters.mtu) < 64 || Number(parameters.mtu) > 65535)
  ) {
    throwValidationError("parameters", "range");
  }
  validateAddress(config.ipv4, 4);
  validateAddress(config.ipv6, 6);
  if (
    (config.gateway4 !== undefined && isIP(config.gateway4) !== 4) ||
    (config.gateway6 !== undefined && isIP(config.gateway6) !== 6)
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    config.mac !== undefined &&
    !/^(?:[a-f0-9]{2}:){5}[a-f0-9]{2}$/i.test(config.mac)
  ) {
    throwValidationError("parameters", "format");
  }
  const names: Readonly<Record<string, string>> = {
    ipv4: "ip",
    gateway4: "gw",
    ipv6: "ip6",
    gateway6: "gw6",
    mac: "hwaddr",
    linkDown: "link_down",
  };
  const native: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(parameters)) {
    if (typeof value === "string") {
      propertyAtom(value);
    }
    native[names[key] ?? key] = value;
  }
  return propertyString(native);
}
/** Serializes rootfs or mpN volume configuration; rootfs rejects mount-only options. */
export function serializeLXCVolume(config: LXCVolume, root = false): string {
  operationParameters(
    config,
    {
      volume: "string",
      storage: "string",
      size: "string",
      path: "string",
      backup: "boolean",
      readOnly: "boolean",
      replicate: "boolean",
      acl: "boolean",
      quota: "boolean",
    },
    false,
  );
  let volume: string;
  if (config.volume !== undefined) {
    if (config.storage !== undefined || config.size !== undefined) {
      throwValidationError("parameters", "format");
    }
    volume = propertyAtom(config.volume);
  } else {
    if (
      config.storage === undefined ||
      config.size === undefined ||
      !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(config.storage)
    ) {
      throwValidationError("parameters", "required");
    }
    const bytes = storageBytes(config.size);
    if (bytes % 1024 ** 3 !== 0) {
      throwValidationError("parameters", "range");
    }
    volume = `${config.storage}:${bytes / 1024 ** 3}`;
  }
  if (root && (config.path !== undefined || config.backup !== undefined)) {
    throwValidationError("parameters", "format");
  }
  if (
    !root &&
    (typeof config.path !== "string" ||
      !config.path.startsWith("/") ||
      config.path.split("/").some((part) => part === "." || part === ".."))
  ) {
    throwValidationError("parameters", "format");
  }
  const flags = operationParameters(
    {
      mp: config.path,
      backup: config.backup,
      ro: config.readOnly,
      replicate: config.replicate,
      acl: config.acl,
      quota: config.quota,
    },
    {
      mp: "string",
      backup: "boolean",
      ro: "boolean",
      replicate: "boolean",
      acl: "boolean",
      quota: "boolean",
    },
    false,
  );
  for (const value of Object.values(flags)) {
    if (typeof value === "string") {
      propertyAtom(value);
    }
  }
  const suffix = propertyString(flags);
  return suffix ? `${volume},${suffix}` : volume;
}
/** Validates literal IPv4/IPv6 CIDRs or documented native assignment modes. */
function validateAddress(value: string | undefined, version: 4 | 6): void {
  if (
    value === undefined ||
    value === "manual" ||
    value === "dhcp" ||
    (version === 6 && value === "auto")
  ) {
    return;
  }
  const [address, prefix, extra] = value.split("/");
  if (
    !address ||
    !prefix ||
    extra !== undefined ||
    isIP(address) !== version ||
    !/^\d+$/.test(prefix) ||
    Number(prefix) > (version === 4 ? 32 : 128)
  ) {
    throwValidationError("parameters", "format");
  }
}
