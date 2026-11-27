import { validateNodeName } from "./data.js";
import { isIP } from "node:net";
import { throwValidationError } from "../errors.js";

/** Validates an address using Node's maintained native IP parser. */
export function validateIP(address: string): 4 | 6 {
  const family = typeof address === "string" ? isIP(address) : 0;
  if ((family !== 4 && family !== 6) || address.includes("%")) {
    throwValidationError("parameters", "format");
  }
  return family;
}
/** Converts an already valid address to an integer solely for subnet/range comparisons. */
export function addressInteger(address: string): bigint {
  const family = validateIP(address);
  if (family === 4) {
    return address
      .split(".")
      .reduce((result, octet) => (result << 8n) | BigInt(octet), 0n);
  }
  let normalized = address;
  if (address.includes(".")) {
    const separator = address.lastIndexOf(":");
    const v4 = addressInteger(address.slice(separator + 1));
    normalized =
      address.slice(0, separator + 1) +
      (v4 >> 16n).toString(16) +
      ":" +
      (v4 & 65535n).toString(16);
  }
  const [left = "", right = ""] = normalized.split("::");
  const first = left === "" ? [] : left.split(":");
  const last = right === "" ? [] : right.split(":");
  const groups = [
    ...first,
    ...Array<string>(8 - first.length - last.length).fill("0"),
    ...last,
  ];
  return groups.reduce(
    (result, group) => (result << 16n) | BigInt("0x" + group),
    0n,
  );
}
/** Validated CIDR comparison data; does not allocate or reserve remote addresses. */
export interface NetworkPrefix {
  /** IP family. */
  family: 4 | 6;
  /** Prefix length in bits. */
  prefix: number;
  /** Canonical network bits. */
  network: bigint;
  /** Number of host bits. */
  hostBits: bigint;
}
/** Validates strict CIDR syntax and canonical network alignment, including public networks. */
export function parseNetwork(
  cidr: string,
  requireNetworkAddress = true,
): NetworkPrefix {
  if (typeof cidr !== "string") {
    throwValidationError("parameters", "type");
  }
  const [address = "", suffix, extra] = cidr.split("/");
  const family = validateIP(address);
  const width = family === 4 ? 32 : 128;
  if (
    extra !== undefined ||
    suffix === undefined ||
    !/^(0|[1-9][0-9]*)$/.test(suffix) ||
    Number(suffix) > width
  ) {
    throwValidationError("parameters", "format");
  }
  const prefix = Number(suffix);
  const hostBits = BigInt(width - prefix);
  const integer = addressInteger(address);
  const network = (integer >> hostBits) << hostBits;
  if (requireNetworkAddress && network !== integer) {
    throwValidationError("parameters", "format");
  }
  return { family, prefix, network, hostBits };
}
/** Checks membership with strict address family matching; no RFC1918/ULA-only policy. */
export function addressInNetwork(
  address: string,
  network: NetworkPrefix,
): boolean {
  return (
    validateIP(address) === network.family &&
    (addressInteger(address) >> network.hostBits) << network.hostBits ===
      network.network
  );
}
/** Validates a colon-separated MAC address without allowing compound-field injection. */
export function validateMAC(address: string): void {
  if (
    typeof address !== "string" ||
    !/^(?:[a-f0-9]{2}:){5}[a-f0-9]{2}$/i.test(address)
  ) {
    throwValidationError("parameters", "format");
  }
}

/** Serializes strict node/peer arrays without permitting delimiter/property injection. */
export function networkList(value: unknown, kind: "node" | "ip"): string {
  if (!Array.isArray(value) || value.length === 0 || value.length > 1024) {
    throwValidationError("parameters", "type");
  }
  for (const entry of value) {
    if (kind === "node") {
      validateNodeName(entry);
    } else {
      validateIP(entry);
    }
  }
  return value.join(",");
}
/** Validates a bounded native integer without coercion. */
export function networkInteger(
  value: unknown,
  minimum: number,
  maximum: number,
): void {
  if (
    typeof value !== "number" ||
    !Number.isSafeInteger(value) ||
    value < minimum ||
    value > maximum
  ) {
    throwValidationError("parameters", "range");
  }
}
