import { ProxmoxResponseError } from "../../errors.js";
import {
  responseObject,
  optionalText,
  optionalNumber,
  optionalBoolean,
} from "../../shared/data.js";
import type { VMConfiguration, NativeDeviceConfiguration } from "./types.js";

/** Normalizes known scalar/property RAM formats without discarding future native fields. */
function memoryValue(value: unknown): number | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value === "number" && Number.isSafeInteger(value) && value >= 16) {
    return value;
  }
  if (typeof value === "string") {
    const match = /^(?:current=)?(\d+)(?:,.*)?$/.exec(value);
    const memory = Number(match?.[1]);
    if (Number.isSafeInteger(memory) && memory >= 16) {
      return memory;
    }
  }
  throw new ProxmoxResponseError();
}
/** Preserves boolean/numeric legacy compound values as native text, without assigning defaults. */
function compoundValue(
  data: Record<string, unknown>,
  key: string,
): string | undefined {
  const value = data[key];
  if (value === undefined || typeof value === "string") {
    return value;
  }
  if (typeof value === "boolean") {
    return String(Number(value));
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }
  throw new ProxmoxResponseError();
}
/** Extracts simple native property atoms; unfamiliar quoting is retained only through raw. */
function deviceValue(raw: string): NativeDeviceConfiguration {
  const properties: Record<string, string> = {};
  let value: string | undefined;
  if (!/["\\]/.test(raw)) {
    for (const [index, atom] of raw.split(",").entries()) {
      const equals = atom.indexOf("=");
      if (equals < 0 && index === 0) {
        value = atom;
      }
      if (equals > 0) {
        const key = atom.slice(0, equals);
        if (key === "__proto__" || Object.hasOwn(properties, key)) {
          return { raw, properties: {} };
        }
        properties[key] = atom.slice(equals + 1);
      }
    }
  }
  return { value, properties, raw };
}
/** Collects only present device fields; unsupported future fields remain in the complete raw response. */
function devices(
  data: Record<string, unknown>,
  pattern: RegExp,
): Readonly<Record<string, NativeDeviceConfiguration>> {
  const result: Record<string, NativeDeviceConfiguration> = {};
  for (const [key, value] of Object.entries(data)) {
    if (pattern.test(key)) {
      if (typeof value !== "string") {
        throw new ProxmoxResponseError();
      }
      result[key] = deviceValue(value);
    }
  }
  return result;
}
/**
 * Validates supported config fields without inventing absent defaults.
 * Native property strings (CPU, boot, agent, startup) remain lossless text; all
 * extra/version-specific fields survive through raw. Device properties are strings.
 */
export function parseConfiguration(value: unknown): VMConfiguration {
  const data = responseObject(value);
  return {
    digest: optionalText(data, "digest"),
    name: optionalText(data, "name"),
    cores: optionalNumber(data, "cores"),
    sockets: optionalNumber(data, "sockets"),
    cpu: compoundValue(data, "cpu"),
    memory: memoryValue(data.memory),
    balloon: optionalNumber(data, "balloon"),
    bios: optionalText(data, "bios"),
    machine: compoundValue(data, "machine"),
    boot: compoundValue(data, "boot"),
    numa: optionalBoolean(data, "numa"),
    agent: compoundValue(data, "agent"),
    tags: optionalText(data, "tags"),
    startup: compoundValue(data, "startup"),
    disks: devices(
      data,
      /^(?:scsi|sata|ide|virtio|unused|efidisk|tpmstate)\d+$/,
    ),
    interfaces: devices(data, /^net\d+$/),
    raw: { ...data },
  };
}
