import { isIP } from "node:net";
import { isRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import type { Parameters } from "../../core/transport.js";
import { operationParameters } from "../qemu/requests.js";
import type {
  NativeCloudInitConfig,
  CloudInitNetwork,
  SnippetReferences,
} from "./types.js";

/** Maximum UTF-8 bytes per supplied/generated Cloud-Init document or local file. */
export const MAX_CLOUD_INIT_BYTES = 256 * 1024;
/** Validates bounded UTF-8 text without including sensitive data in errors. */
export function boundedText(value: unknown): string {
  if (
    typeof value !== "string" ||
    value.includes("\0") ||
    Buffer.byteLength(value) > MAX_CLOUD_INIT_BYTES
  ) {
    throwValidationError("parameters", "range");
  }
  return value;
}
/** Validates exact known keys while allowing explicitly undefined optional fields. */
export function objectKeys(
  value: unknown,
  allowed: readonly string[],
): asserts value is Record<string, unknown> {
  if (
    !isRecord(value) ||
    Object.keys(value).some((key) => !allowed.includes(key))
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Validates decoded OpenSSH public-key lines. Private keys/options/newline injection are rejected. */
export function publicKeys(value: unknown): string[] {
  if (!Array.isArray(value)) {
    throwValidationError("parameters", "type");
  }
  const keys = Array.from(value).map((key: unknown) => {
    const text = boundedText(key);
    if (
      !/^(?:ssh-(?:rsa|ed25519)|ecdsa-sha2-nistp(?:256|384|521)|sk-ssh-ed25519@openssh.com|sk-ecdsa-sha2-nistp256@openssh.com) [A-Za-z0-9+/]+={0,3}(?: [^\r\n]*)?$/.test(
        text,
      )
    ) {
      throwValidationError("parameters", "format");
    }
    return text;
  });
  boundedText(keys.join("\n"));
  return [...new Set(keys)];
}
/** Validates snippet storage references without paths, delimiters or implicit remote uploads. */
export function snippetReference(value: unknown): string {
  if (
    typeof value !== "string" ||
    !/^[a-z][a-z0-9_-]*:snippets\/[a-z0-9_-][a-z0-9_.-]*$/i.test(value) ||
    value.includes("..")
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
/** Serializes existing cicustom references; no guest data is read or deployed. */
export function serializeReferences(references: unknown): string {
  objectKeys(references, ["user", "network", "meta", "vendor"]);
  const parts: string[] = [];
  for (const [key, value] of Object.entries(references)) {
    if (value !== undefined) {
      parts.push(`${key}=${snippetReference(value)}`);
    }
  }
  return parts.join(",");
}
/** Validates one static/automatic IP family; no family or gateway is silently inferred. */
function addressFamily(value: unknown, family: 4 | 6): string[] {
  objectKeys(value, ["address", "gateway", "mode"]);
  const key = family === 4 ? "ip" : "ip6";
  if (value.mode !== undefined) {
    if (
      value.address !== undefined ||
      value.gateway !== undefined ||
      (value.mode !== "dhcp" && !(family === 6 && value.mode === "auto"))
    ) {
      throwValidationError("parameters", "format");
    }
    return [`${key}=${value.mode}`];
  }
  if (typeof value.address !== "string") {
    throwValidationError("parameters", "required");
  }
  const [address, prefix, extra] = value.address.split("/");
  const max = family === 4 ? 32 : 128;
  if (
    !address ||
    isIP(address) !== family ||
    prefix === undefined ||
    !/^\d+$/.test(prefix) ||
    Number(prefix) > max ||
    extra !== undefined
  ) {
    throwValidationError("parameters", "format");
  }
  const result = [`${key}=${address}/${Number(prefix)}`];
  if (value.gateway !== undefined) {
    if (typeof value.gateway !== "string" || isIP(value.gateway) !== family) {
      throwValidationError("parameters", "format");
    }
    result.push(`${family === 4 ? "gw" : "gw6"}=${value.gateway}`);
  }
  return result;
}
/** Serializes one IP configuration without changing unrelated interfaces. */
export function serializeNetwork(value: unknown): string {
  objectKeys(value, ["ipv4", "ipv6"]);
  const parts: string[] = [];
  if (value.ipv4 !== undefined) {
    parts.push(...addressFamily(value.ipv4, 4));
  }
  if (value.ipv6 !== undefined) {
    parts.push(...addressFamily(value.ipv6, 6));
  }
  if (parts.length === 0) {
    throwValidationError("parameters", "required");
  }
  return parts.join(",");
}
/** Validates a canonical net0–31 numeric index, rejecting numeric strings at direct builder boundaries. */
export function networkIndex(index: number): void {
  if (!Number.isSafeInteger(index) || index < 0 || index > 31) {
    throwValidationError("parameters", "range");
  }
}
/** Validates DNS server/domain lists; only documented address-list/searchdomain serialization is used. */
function stringList(value: unknown, ip: boolean): string {
  if (!Array.isArray(value) || value.length === 0) {
    throwValidationError("parameters", "type");
  }
  for (const entry of value) {
    if (
      typeof entry !== "string" ||
      (ip && isIP(entry) === 0) ||
      (!ip && !/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/i.test(entry))
    ) {
      throwValidationError("parameters", "format");
    }
  }
  return boundedText([...new Set(value)].join(" "));
}
/**
 * Serializes only verified native settings. Decoded keys get exactly one property-level
 * encoding; the HTTP transport then form-encodes that native value independently.
 */
export function serializeNative(config: NativeCloudInitConfig): Parameters {
  objectKeys(config, [
    "username",
    "password",
    "sshKeys",
    "dns",
    "searchDomains",
    "networks",
    "type",
    "upgrade",
    "custom",
  ]);
  const values = operationParameters(
    {
      username: config.username,
      password: config.password,
      type: config.type,
      upgrade: config.upgrade,
    },
    {
      username: "string",
      password: "string",
      type: ["nocloud", "configdrive2", "opennebula"],
      upgrade: "boolean",
    },
    false,
  );
  const result: Record<string, string | number | boolean> = {};
  if (typeof values.username === "string") {
    if (!/^[a-z_][a-z0-9_-]*[$]?$/i.test(values.username)) {
      throwValidationError("parameters", "format");
    }
    result.ciuser = values.username;
  }
  if (typeof values.password === "string") {
    result.cipassword = boundedText(values.password);
  }
  if (values.type !== undefined) {
    result.citype = values.type;
  }
  if (values.upgrade !== undefined) {
    result.ciupgrade = values.upgrade;
  }
  if (config.sshKeys !== undefined) {
    result.sshkeys = encodeURIComponent(publicKeys(config.sshKeys).join("\n"));
  }
  if (config.dns !== undefined) {
    result.nameserver = stringList(config.dns, true);
  }
  if (config.searchDomains !== undefined) {
    result.searchdomain = stringList(config.searchDomains, false);
  }
  if (config.custom !== undefined) {
    result.cicustom = serializeReferences(config.custom);
  }
  if (config.networks !== undefined) {
    if (!isRecord(config.networks)) {
      throwValidationError("parameters", "type");
    }
    for (const [key, network] of Object.entries(config.networks)) {
      if (!/^(?:0|[1-9]\d*)$/.test(key)) {
        throwValidationError("parameters", "format");
      }
      networkIndex(Number(key));
      result[`ipconfig${key}`] = serializeNetwork(network);
    }
  }
  boundedText(JSON.stringify(result));
  return result;
}
