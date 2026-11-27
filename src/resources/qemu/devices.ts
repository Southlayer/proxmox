import { throwValidationError } from "../../errors.js";
import { isRecord } from "../../core/validation.js";
import { validateDeviceKey } from "./configuration.js";
import { operationParameters } from "./requests.js";
import { storageBytes } from "./units.js";
import type {
  DiskDefinition,
  DiskBus,
  DiskEntry,
  DiskId,
  NetworkEntry,
  NetworkInterfaceConfig,
} from "./device-types.js";

/** Native NIC property schema kept separate from validation and serialization workflows. */
const NETWORK_RULES = {
  model: [
    "virtio",
    "e1000",
    "e1000e",
    "e1000-82540em",
    "e1000-82544gc",
    "e1000-82545em",
    "i82551",
    "i82557b",
    "i82559er",
    "ne2k_isa",
    "ne2k_pci",
    "pcnet",
    "rtl8139",
    "vmxnet3",
  ],
  bridge: "string",
  mac: "string",
  tag: "integer",
  firewall: "boolean",
  mtu: "integer",
  queues: "integer",
  linkDown: "boolean",
} as const;

/**
 * Validates property atoms before comma/equals joining. Compound escaping is not universal in PVE;
 * reject delimiters rather than silently introducing additional options.
 */
export function propertyAtom(value: unknown): string {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    /[,=\s\x00-\x1f\x7f]/.test(value)
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
/** Formats booleans as native 0/1, preserving explicit false/zero and deterministic insertion order. */
export function propertyString(
  properties: Readonly<Record<string, string | number | boolean>>,
): string {
  return Object.entries(properties)
    .map(
      ([key, value]) =>
        `${key}=${typeof value === "boolean" ? Number(value) : value}`,
    )
    .join(",");
}
/**
 * Serializes disk allocation/existing-volume configuration once, without I/O.
 * @throws {ProxmoxValidationError} For incompatible sources, unsafe delimiters, bus/index or property values.
 */
export function serializeDisk(id: DiskId, definition: DiskDefinition): string {
  validateDeviceKey(id);
  if (!isRecord(definition)) {
    throwValidationError("parameters", "type");
  }
  const { storage, size, volume, ...properties } = definition;
  if (Object.hasOwn(definition, "signal")) {
    throwValidationError("parameters", "format");
  }
  let source: string;
  if (volume !== undefined) {
    if (storage !== undefined || size !== undefined) {
      throwValidationError("parameters", "format");
    }
    source = propertyAtom(volume);
  } else {
    if (typeof storage !== "string" || !/^[a-z][a-z0-9_-]*$/i.test(storage)) {
      throwValidationError("parameters", "format");
    }
    source = `${storage}:${storageBytes(size) / 1024 ** 3}`;
  }
  const values = operationParameters(properties, {
    discard: "boolean",
    iothread: "boolean",
    backup: "boolean",
    cache: ["none", "writethrough", "writeback", "unsafe", "directsync"],
    format: ["raw", "qcow2", "vmdk"],
    media: ["disk", "cdrom"],
  });
  if (values.iothread !== undefined && !/^(scsi|virtio)/.test(id)) {
    throwValidationError("parameters", "format");
  }
  if (typeof values.discard === "boolean") {
    values.discard = values.discard ? "on" : "ignore";
  }
  const suffix = propertyString(values);
  return suffix ? `${source},${suffix}` : source;
}
/** Serializes one complete NIC field; never fetches, merges or mutates remote configuration. */
export function serializeNetwork(config: NetworkInterfaceConfig): string {
  if (!isRecord(config)) {
    throwValidationError("parameters", "type");
  }
  const { rate, ...rest } = config;
  if (Object.hasOwn(config, "signal")) {
    throwValidationError("parameters", "format");
  }
  const values = operationParameters(rest, NETWORK_RULES, false);
  if (typeof values.model !== "string") {
    throwValidationError("parameters", "required");
  }
  validateNetworkValues(values);
  if (rate !== undefined) {
    if (typeof rate !== "number" || !Number.isFinite(rate) || rate < 0) {
      throwValidationError("parameters", "range");
    }
    values.rate = rate;
  }
  const model = values.model;
  delete values.model;
  const mac = values.mac;
  delete values.mac;
  if (values.linkDown !== undefined) {
    values.link_down = values.linkDown;
    delete values.linkDown;
  }
  let prefix = model;
  if (typeof mac === "string") {
    prefix += `=${mac.toUpperCase()}`;
  }
  const suffix = propertyString(values);
  return suffix ? `${prefix},${suffix}` : prefix;
}
/** Checks MAC/VLAN/MTU/queues and bridge atoms using the pinned schema limits. */
function validateNetworkValues(
  values: Record<string, string | number | boolean>,
): void {
  if (values.bridge !== undefined) {
    propertyAtom(values.bridge);
  }
  if (
    values.mac !== undefined &&
    (typeof values.mac !== "string" ||
      !/^(?:[a-f\d]{2}:){5}[a-f\d]{2}$/i.test(values.mac))
  ) {
    throwValidationError("parameters", "format");
  }
  for (const [key, minimum, maximum] of [
    ["tag", 1, 4094],
    ["mtu", 1, 65520],
    ["queues", 0, 64],
  ] as const) {
    const value = values[key];
    if (typeof value === "number" && (value < minimum || value > maximum)) {
      throwValidationError("parameters", "range");
    }
  }
  if (values.mtu !== undefined && values.model !== "virtio") {
    throwValidationError("parameters", "format");
  }
}
/** Small disk slot helpers. Configuration is snapshotted immediately by the VM builder. */
export const disk = {
  /** Selects a SCSI slot (0–30); storage uses explicit size units. */
  scsi(index: number, config: DiskDefinition): DiskEntry {
    return diskEntry("scsi", index, config);
  },
  /** Selects a VirtIO block slot (0–15). */
  virtio(index: number, config: DiskDefinition): DiskEntry {
    return diskEntry("virtio", index, config);
  },
  /** Selects a SATA slot (0–5). */
  sata(index: number, config: DiskDefinition): DiskEntry {
    return diskEntry("sata", index, config);
  },
  /** Selects an IDE slot (0–3). */
  ide(index: number, config: DiskDefinition): DiskEntry {
    return diskEntry("ide", index, config);
  },
};
/** Validates/snapshots a disk helper result without allocating any remote storage. */
function diskEntry(
  bus: DiskBus,
  index: number,
  config: DiskDefinition,
): DiskEntry {
  if (!Number.isSafeInteger(index)) {
    throwValidationError("parameters", "type");
  }
  const id: DiskId = `${bus}${index}`;
  serializeDisk(id, config);
  return { id, config: { ...config } };
}
/** Common NIC slot helpers; other verified models use ordinary typed objects. */
export const nic = {
  /** Selects VirtIO and validates a NIC configuration snapshot. */
  virtio(
    index: number,
    config: Omit<NetworkInterfaceConfig, "model"> = {},
  ): NetworkEntry {
    return networkEntry(index, { ...config, model: "virtio" });
  },
  /** Selects e1000 for guests without VirtIO drivers. */
  e1000(
    index: number,
    config: Omit<NetworkInterfaceConfig, "model"> = {},
  ): NetworkEntry {
    return networkEntry(index, { ...config, model: "e1000" });
  },
};
/** Validates and snapshots one NIC slot helper. */
function networkEntry(
  index: number,
  config: NetworkInterfaceConfig,
): NetworkEntry {
  if (!Number.isSafeInteger(index)) {
    throwValidationError("parameters", "type");
  }
  validateDeviceKey(`net${index}`, true);
  serializeNetwork(config);
  return { index, config: { ...config } };
}
