import { isIP } from "node:net";
import { ProxmoxResponseError } from "../../errors.js";
import {
  responseObject,
  responseArray,
  textField,
  numberField,
  optionalText,
  optionalNumber,
  optionalBoolean,
} from "../../shared/data.js";
import type {
  GuestCapabilities,
  GuestCommand,
  GuestOSInfo,
  GuestNetworkInterface,
  GuestIPAddress,
  GuestFilesystem,
} from "./types.js";

/** Validates a reported command without guessing absent enabled flags. */
function command(value: unknown): GuestCommand {
  const data = responseObject(value);
  const enabled = optionalBoolean(data, "enabled");
  if (enabled === undefined) {
    throw new ProxmoxResponseError();
  }
  return { name: textField(data, "name"), enabled, raw: { ...data } };
}
/** Parses QGA info's underscore-named supported_commands array. */
export function capabilities(value: unknown): GuestCapabilities {
  const data = responseObject(value);
  return {
    version: textField(data, "version"),
    commands: responseArray(data.supported_commands, command),
    raw: { ...data },
  };
}
/** Parses supported OS fields while preserving future fields through raw. */
export function osInfo(value: unknown): GuestOSInfo {
  const data = responseObject(value);
  return {
    id: optionalText(data, "id"),
    name: optionalText(data, "name"),
    version: optionalText(data, "version"),
    kernelRelease: optionalText(data, "kernel-release"),
    prettyName: optionalText(data, "pretty-name"),
    versionId: optionalText(data, "version-id"),
    kernelVersion: optionalText(data, "kernel-version"),
    machine: optionalText(data, "machine"),
    variant: optionalText(data, "variant"),
    variantId: optionalText(data, "variant-id"),
    raw: { ...data },
  };
}
/** Parses one native address and validates its prefix against the reported family. */
function address(value: unknown): GuestIPAddress {
  const data = responseObject(value);
  const family = textField(data, "ip-address-type");
  const prefix = numberField(data, "prefix");
  const ip = textField(data, "ip-address");
  if (
    !["ipv4", "ipv6"].includes(family) ||
    (family === "ipv4" && isIP(ip) !== 4) ||
    (family === "ipv6" && isIP(ip) !== 6) ||
    !Number.isInteger(prefix) ||
    prefix < 0 ||
    prefix > 128 ||
    (family === "ipv4" && prefix > 32)
  ) {
    throw new ProxmoxResponseError();
  }
  return {
    family,
    address: ip,
    prefix,
    raw: { ...data },
  };
}
/** Parses guest NIC metadata without interpreting it as hypervisor configuration. */
export function networkInterface(value: unknown): GuestNetworkInterface {
  const data = responseObject(value);
  return {
    name: textField(data, "name"),
    mac: optionalText(data, "hardware-address"),
    addresses:
      data["ip-addresses"] === undefined
        ? undefined
        : responseArray(data["ip-addresses"], address),
    raw: { ...data },
  };
}
/** Parses a filesystem without inventing missing utilization values. */
export function filesystem(value: unknown): GuestFilesystem {
  const data = responseObject(value);
  return {
    name: textField(data, "name"),
    mountpoint: textField(data, "mountpoint"),
    type: textField(data, "type"),
    usedBytes: optionalNumber(data, "used-bytes"),
    totalBytes: optionalNumber(data, "total-bytes"),
    raw: { ...data },
  };
}
