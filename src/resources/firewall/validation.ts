import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import {
  validateIP,
  parseNetwork,
  addressInteger,
  networkInteger,
} from "../../shared/network.js";
import type {
  FirewallScope,
  FirewallRuleConfiguration,
  FirewallRuleUpdate,
} from "./types.js";

/** Native logging severities from the pinned firewall schema. */
export const FIREWALL_LOG_LEVELS = [
  "emerg",
  "alert",
  "crit",
  "err",
  "warning",
  "notice",
  "info",
  "debug",
  "nolog",
] as const;
/** Validates native aliases/IP sets (64 chars) or shared security groups (18 chars). */
export function firewallName(name: string, group = false): string {
  if (
    typeof name !== "string" ||
    !/^[a-z][a-z0-9_-]+$/i.test(name) ||
    name.length > (group ? 18 : 64)
  ) {
    throwValidationError("parameters", "format");
  }
  return name;
}
/** Checks native one-line comments without retaining their contents in diagnostics. */
export function firewallComment(comment: unknown): void {
  if (
    typeof comment !== "string" ||
    comment.length > 4096 ||
    /[\r\n\0]/.test(comment)
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Validates native single IP/CIDR or alias syntax for reusable address objects. */
export function firewallAddress(
  value: string,
  allowAlias = false,
): number | undefined {
  if (typeof value !== "string" || value.length === 0 || value.length > 512) {
    throwValidationError("parameters", "format");
  }
  if (allowAlias && /^(?:dc\/|guest\/)?[a-z][a-z0-9_-]+$/i.test(value)) {
    return undefined;
  }
  if (value.includes("/")) {
    return parseNetwork(value).family;
  }
  return validateIP(value);
}
/** Validates native address expressions, including scoped references and same-family ranges/lists. */
export function firewallAddressSpec(value: string): number | undefined {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    value.length > 512 ||
    /[\s\0]/.test(value)
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    /^\+(?:(?:dc|guest|sdn)\/)?[a-z][a-z0-9_-]+$/i.test(value) ||
    /^(?:dc\/|guest\/)?[a-z][a-z0-9_-]+$/i.test(value)
  ) {
    return undefined;
  }
  const parts = value.split(",");
  let family: number | undefined;
  for (const part of parts) {
    const range = part.split("-");
    if (range.length > 2 || (range.length === 2 && parts.length !== 1)) {
      throwValidationError("parameters", "format");
    }
    for (const address of range) {
      const current = firewallAddress(address);
      if (family !== undefined && family !== current) {
        throwValidationError("parameters", "format");
      }
      family = current;
    }
    if (range.length === 2) {
      const start = range[0];
      const end = range[1];
      if (
        start === undefined ||
        end === undefined ||
        start.includes("/") ||
        end.includes("/") ||
        addressInteger(start) > addressInteger(end)
      ) {
        throwValidationError("parameters", "range");
      }
    }
  }
  return family;
}
/** Validates port/service lists and native 15-numeric-entry budget without host service discovery. */
export function firewallPorts(value: string): void {
  if (typeof value !== "string" || value.length === 0 || value.length > 512) {
    throwValidationError("parameters", "format");
  }
  let numbers = 0;
  for (const part of value.split(",")) {
    if (/^[a-z][a-z0-9_-]*$/i.test(part)) {
      continue;
    }
    if (!/^\d+(?::\d+)?$/.test(part)) {
      throwValidationError("parameters", "format");
    }
    const [start = "", end = start] = part.split(":");
    networkInteger(Number(start), 0, 65535);
    networkInteger(Number(end), Number(start), 65535);
    numbers += part.includes(":") ? 2 : 1;
  }
  if (numbers > 15) {
    throwValidationError("parameters", "range");
  }
}
/** Validates native scope direction capabilities without assuming identical backends. */
function validateDirection(scope: FirewallScope, type: string): void {
  if (
    (scope === "vm" && type === "forward") ||
    (scope === "vnet" && type !== "forward" && type !== "group") ||
    (scope === "group" && type === "group")
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Serializes high-level rule names to verified native scalar fields; never enables a rule implicitly. */
export function firewallRuleParameters(
  config: FirewallRuleConfiguration | FirewallRuleUpdate,
  scope: FirewallScope,
  create: boolean,
): Record<string, string | number | boolean> {
  const fields = operationParameters(
    config,
    {
      direction: ["in", "out", "forward", "group"],
      action: "string",
      protocol: "string",
      source: "string",
      destination: "string",
      destinationPort: "string",
      sourcePort: "string",
      enabled: "boolean",
      comment: "string",
      log: FIREWALL_LOG_LEVELS,
      interface: "string",
      macro: "string",
      icmpType: "string",
    },
    false,
  );
  if (
    create &&
    (fields.direction === undefined || fields.action === undefined)
  ) {
    throwValidationError("parameters", "required");
  }
  if (fields.direction !== undefined) {
    validateDirection(scope, String(fields.direction));
  }
  if (fields.action !== undefined) {
    firewallName(String(fields.action), true);
    if (fields.direction === "group") {
      firewallName(String(fields.action), true);
    } else if (
      fields.direction !== undefined &&
      !["ACCEPT", "DROP", "REJECT"].includes(String(fields.action))
    ) {
      throwValidationError("parameters", "format");
    }
  }
  validateRuleMatches(fields, scope);
  const mapping: Readonly<Record<string, string>> = {
    direction: "type",
    protocol: "proto",
    destination: "dest",
    destinationPort: "dport",
    sourcePort: "sport",
    enabled: "enable",
    interface: "iface",
    icmpType: "icmp-type",
  };
  const native: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(fields)) {
    native[mapping[key] ?? key] =
      typeof value === "boolean" ? Number(value) : value;
  }
  return native;
}
/** Validates match families, protocols and scope-specific interface restrictions. */
function validateRuleMatches(
  fields: Record<string, string | number | boolean>,
  scope: FirewallScope,
): void {
  const sourceFamily =
    fields.source === undefined
      ? undefined
      : firewallAddressSpec(String(fields.source));
  const destinationFamily =
    fields.destination === undefined
      ? undefined
      : firewallAddressSpec(String(fields.destination));
  if (
    sourceFamily !== undefined &&
    destinationFamily !== undefined &&
    sourceFamily !== destinationFamily
  ) {
    throwValidationError("parameters", "format");
  }
  for (const key of ["sourcePort", "destinationPort"]) {
    if (fields[key] !== undefined) {
      firewallPorts(String(fields[key]));
    }
  }
  if (
    fields.protocol !== undefined &&
    !/^(?:[a-z][a-z0-9_-]*|\d{1,3})$/i.test(String(fields.protocol))
  ) {
    throwValidationError("parameters", "format");
  }
  if (typeof fields.protocol === "string" && /^\d+$/.test(fields.protocol)) {
    networkInteger(Number(fields.protocol), 0, 255);
  }
  if (fields.comment !== undefined) {
    firewallComment(fields.comment);
  }
  if (
    fields.interface !== undefined &&
    (scope === "vnet" ||
      scope === "group" ||
      !/^[a-z0-9_.:+-]{1,64}$/i.test(String(fields.interface)) ||
      (scope === "vm" &&
        !/^net(?:[0-9]|[12][0-9]|3[01])$/.test(String(fields.interface))))
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    fields.macro !== undefined &&
    !/^[a-z][a-z0-9_-]{0,127}$/i.test(String(fields.macro))
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    fields.icmpType !== undefined &&
    (!/^[a-z0-9_-]{1,64}$/i.test(String(fields.icmpType)) ||
      (fields.protocol !== undefined &&
        !["icmp", "icmpv6", "ipv6-icmp"].includes(String(fields.protocol))))
  ) {
    throwValidationError("parameters", "format");
  }
}
