import { operationParameters } from "../qemu/requests.js";
import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import {
  parseNetwork,
  validateIP,
  networkInteger,
} from "../../shared/network.js";
import type {
  HostNetworkConfiguration,
  HostNetworkWriteOptions,
} from "./network-types.js";

/** Validates native host interface names without path, shell or compound injection. */
export function hostInterfaceName(name: string): string {
  if (
    typeof name !== "string" ||
    !/^[a-z0-9_][a-z0-9_.:-]{0,14}$/i.test(name)
  ) {
    throwValidationError("parameters", "format");
  }
  return name;
}
/** Serializes explicit interface lists, preserving empty bridge lists without arbitrary properties. */
function interfaceList(value: unknown): string {
  if (!Array.isArray(value) || value.length > 1024) {
    throwValidationError("parameters", "type");
  }
  return value.map(hostInterfaceName).join(" ");
}
/** Checks strict VLAN lists and inclusive ranges. */
function validateVLANs(value: string): void {
  if (!value || value.length > 4096) {
    throwValidationError("parameters", "format");
  }
  for (const part of value.split(" ")) {
    const match = /^(\d+)(?:-(\d+))?$/.exec(part);
    if (!match) {
      throwValidationError("parameters", "format");
    }
    const start = Number(match[1]);
    const end = Number(match[2] ?? match[1]);
    networkInteger(start, 1, 4094);
    networkInteger(end, start, 4094);
  }
}
/** Validates and serializes native host options; does not apply or discover interfaces. */
export function hostNetworkParameters(
  config: Partial<HostNetworkConfiguration>,
): Record<string, string | number | boolean> {
  requireRecord(config, "parameters");
  const fields: Record<string, unknown> = { ...config };
  for (const key of ["bridge_ports", "slaves", "ovs_ports", "ovs_bonds"]) {
    if (fields[key] !== undefined) {
      fields[key] = interfaceList(fields[key]);
    }
  }
  const parameters = operationParameters(
    fields,
    {
      iface: "string",
      type: [
        "bridge",
        "bond",
        "eth",
        "alias",
        "vlan",
        "OVSBridge",
        "OVSBond",
        "OVSPort",
        "OVSIntPort",
      ],
      cidr: "string",
      cidr6: "string",
      gateway: "string",
      gateway6: "string",
      mtu: "integer",
      autostart: "boolean",
      comments: "string",
      comments6: "string",
      bridge_ports: "string",
      bridge_vlan_aware: "boolean",
      bridge_vids: "string",
      slaves: "string",
      bond_mode: [
        "balance-rr",
        "active-backup",
        "balance-xor",
        "broadcast",
        "802.3ad",
        "balance-tlb",
        "balance-alb",
        "balance-slb",
        "lacp-balance-slb",
        "lacp-balance-tcp",
      ],
      "bond-primary": "string",
      bond_xmit_hash_policy: ["layer2", "layer2+3", "layer3+4"],
      "vlan-raw-device": "string",
      "vlan-id": "integer",
      ovs_ports: "string",
      ovs_bonds: "string",
      ovs_bridge: "string",
      ovs_tag: "integer",
      ovs_options: "string",
      vrf: "string",
      "ip-forward": "boolean",
    },
    false,
  );
  if (parameters.type === undefined) {
    throwValidationError("parameters", "required");
  }
  validateHostAddresses(parameters);
  validateHostFields(parameters);
  return parameters;
}
/** Checks address family/prefix without incorrectly requiring host CIDRs to be network addresses. */
function validateHostAddresses(
  fields: Record<string, string | number | boolean>,
): void {
  for (const [key, family] of [
    ["cidr", 4],
    ["cidr6", 6],
  ] as const) {
    if (
      fields[key] !== undefined &&
      (typeof fields[key] !== "string" ||
        parseNetwork(fields[key], false).family !== family)
    ) {
      throwValidationError("parameters", "format");
    }
  }
  for (const [key, family] of [
    ["gateway", 4],
    ["gateway6", 6],
  ] as const) {
    if (
      fields[key] !== undefined &&
      (typeof fields[key] !== "string" || validateIP(fields[key]) !== family)
    ) {
      throwValidationError("parameters", "format");
    }
  }
}
/** Validates native reference fields, options and numeric bounds without echoing values. */
function validateHostFields(
  fields: Record<string, string | number | boolean>,
): void {
  for (const key of [
    "iface",
    "bond-primary",
    "vlan-raw-device",
    "ovs_bridge",
    "vrf",
  ]) {
    if (fields[key] !== undefined) {
      hostInterfaceName(String(fields[key]));
    }
  }
  if (fields.mtu !== undefined) {
    networkInteger(fields.mtu, 1280, 65520);
  }
  for (const key of ["vlan-id", "ovs_tag"]) {
    if (fields[key] !== undefined) {
      networkInteger(fields[key], 1, 4094);
    }
  }
  if (fields.bridge_vids !== undefined) {
    validateVLANs(String(fields.bridge_vids));
  }
  for (const key of ["comments", "comments6", "ovs_options"]) {
    const value = fields[key];
    if (
      typeof value === "string" &&
      (value.length > 4096 ||
        /<%|\$\{|\0/.test(value) ||
        (key === "ovs_options" &&
          (/[\r\n]/.test(value) || value.length > 1024)))
    ) {
      throwValidationError("parameters", "format");
    }
  }
}
/** Validates explicit native field removal and avoids removing supplied properties. */
export function hostNetworkControls(
  options: HostNetworkWriteOptions,
  fields: Record<string, string | number | boolean>,
): Record<string, string | number | boolean> {
  requireRecord(options, "parameters");
  const { delete: removed, ...readOptions } = options;
  operationParameters(readOptions, {});
  if (removed === undefined) {
    return fields;
  }
  if (!Array.isArray(removed) || removed.length === 0 || removed.length > 64) {
    throwValidationError("parameters", "type");
  }
  for (const field of removed) {
    if (
      typeof field !== "string" ||
      !/^[a-z][a-z0-9_-]*$/i.test(field) ||
      ["iface", "type"].includes(field) ||
      Object.hasOwn(fields, field)
    ) {
      throwValidationError("parameters", "format");
    }
  }
  return { ...fields, delete: removed.join(",") };
}
