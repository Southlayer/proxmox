import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import type { CephOSDConfiguration } from "./osd-types.js";
/** Trusted remote device path validation; never statted, interpreted or opened on the SDK host. */
function devicePath(value: unknown): string {
  if (
    typeof value !== "string" ||
    value.length > 4096 ||
    !/^\/dev\/[a-zA-Z0-9_./:-]+$/.test(value) ||
    value
      .slice(5)
      .split("/")
      .some((segment) => ["", ".", ".."].includes(segment))
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
/** Serializes verified destructive BlueStore parameters with explicit binary GiB units and collision guards. */
export function osdCreationParameters(
  config: CephOSDConfiguration,
): Record<string, string | number | boolean> {
  const parameters = operationParameters(
    config,
    {
      destroy: "boolean",
      device: "string",
      dbDevice: "string",
      dbSizeGiB: "number",
      walDevice: "string",
      walSizeGiB: "number",
      encrypted: "boolean",
      deviceClass: "string",
      osdsPerDevice: "integer",
    },
    false,
  );
  if (parameters.destroy !== true) {
    throwValidationError("parameters", "required");
  }
  const devices = [devicePath(parameters.device)];
  for (const field of ["dbDevice", "walDevice"] as const) {
    if (parameters[field] !== undefined) {
      devices.push(devicePath(parameters[field]));
    }
  }
  if (
    new Set(devices).size !== devices.length ||
    (parameters.osdsPerDevice !== undefined &&
      (Number(parameters.osdsPerDevice) < 1 || devices.length > 1))
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    (parameters.dbSizeGiB !== undefined &&
      (parameters.dbDevice === undefined ||
        Number(parameters.dbSizeGiB) < 1)) ||
    (parameters.walSizeGiB !== undefined &&
      (parameters.walDevice === undefined ||
        Number(parameters.walSizeGiB) < 0.5))
  ) {
    throwValidationError("parameters", "range");
  }
  if (
    parameters.deviceClass !== undefined &&
    (typeof parameters.deviceClass !== "string" ||
      !/^[a-zA-Z0-9_-]{1,128}$/.test(parameters.deviceClass))
  ) {
    throwValidationError("parameters", "format");
  }
  const names: Readonly<Record<string, string>> = {
    device: "dev",
    dbDevice: "db_dev",
    dbSizeGiB: "db_dev_size",
    walDevice: "wal_dev",
    walSizeGiB: "wal_dev_size",
    deviceClass: "crush-device-class",
    osdsPerDevice: "osds-per-device",
  };
  delete parameters.destroy;
  const result: Record<string, string | number | boolean> = {};
  for (const [field, value] of Object.entries(parameters)) {
    result[names[field] ?? field] = value;
  }
  return result;
}
