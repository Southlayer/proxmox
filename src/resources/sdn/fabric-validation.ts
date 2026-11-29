import { isIP } from "node:net";
import type { Parameters } from "../../core/transport.js";
import { requireRecord } from "../../core/validation.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import { validateSDNLockToken } from "./requests.js";
import type {
  FabricConfig,
  FabricNodeConfig,
  FabricWriteOptions,
} from "./fabric-types.js";
/** Validates the pinned 2–8 character native Fabric schema, including hyphens. */
export function fabricIdentifier(id: string): string {
  if (typeof id !== "string" || !/^[a-z0-9][a-z0-9-]{0,6}[a-z0-9]$/i.test(id)) {
    throwValidationError("parameters", "format");
  }
  return id;
}
/** Validates native protocol-specific scalars and array encoding; no host setup is performed. */
export function fabricParameters(
  config: FabricConfig | FabricNodeConfig,
  node: boolean,
): Parameters {
  requireRecord(config, "parameters");
  const scalar: Record<string, unknown> = {};
  const arrays: Record<string, readonly string[]> = {};
  const lists = node
    ? ["interfaces", "allowed_ips", "peers"]
    : ["redistribute"];
  for (const [key, value] of Object.entries(config)) {
    if (value === undefined) {
      continue;
    }
    if (lists.includes(key)) {
      if (
        !Array.isArray(value) ||
        value.some((entry) => typeof entry !== "string")
      ) {
        throwValidationError("parameters", "type");
      }
      arrays[key] = [...value];
    } else {
      scalar[key] = value;
    }
  }
  const protocol = {
    protocol: ["openfabric", "ospf", "bgp", "wireguard"],
  } as const;
  const parameters = {
    ...operationParameters(
      scalar,
      node
        ? {
            ...protocol,
            ip: "string",
            ip6: "string",
            public_key: "string",
            role: ["internal", "external"],
            endpoint: "string",
          }
        : {
            ...protocol,
            zone: "string",
            ip_prefix: "string",
            ip6_prefix: "string",
            hello_interval: "number",
            csnp_interval: "number",
            area: "string",
            route_filter: "string",
            persistent_keepalive: "number",
          },
      false,
    ),
    ...arrays,
  };
  if (parameters.protocol === undefined) {
    throwValidationError("parameters", "required");
  }
  for (const field of ["hello_interval", "csnp_interval"]) {
    const value = parameters[field];
    if (typeof value === "number" && (value < 1 || value > 600)) {
      throwValidationError("parameters", "range");
    }
  }
  if (
    typeof parameters.persistent_keepalive === "number" &&
    (parameters.persistent_keepalive < 0 ||
      parameters.persistent_keepalive > 65535)
  ) {
    throwValidationError("parameters", "range");
  }
  if (
    parameters.ip !== undefined &&
    (typeof parameters.ip !== "string" || isIP(parameters.ip) !== 4)
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    parameters.ip6 !== undefined &&
    (typeof parameters.ip6 !== "string" || isIP(parameters.ip6) !== 6)
  ) {
    throwValidationError("parameters", "format");
  }
  return parameters;
}
/** Validates controls independently, preserving false/zero fields and explicit native lock ownership. */
export function fabricControls(
  options: FabricWriteOptions,
  parameters: Parameters = {},
  update = false,
): Parameters {
  requireRecord(options, "parameters");
  const { delete: removed, lockToken, ...settings } = options;
  const controls: Record<
    string,
    string | number | boolean | readonly string[]
  > = { ...operationParameters(settings, { digest: "string" }) };
  if (
    typeof controls.digest === "string" &&
    !/^[a-f0-9]{40}$/i.test(controls.digest)
  ) {
    throwValidationError("parameters", "format");
  }
  if (lockToken !== undefined) {
    validateSDNLockToken(lockToken);
    controls["lock-token"] = lockToken;
  }
  if (removed !== undefined) {
    if (
      !update ||
      !Array.isArray(removed) ||
      removed.some(
        (key) =>
          typeof key !== "string" ||
          !/^[a-z][a-z0-9_]*$/i.test(key) ||
          Object.hasOwn(parameters, key),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    controls.delete = [...removed];
  }
  return controls;
}
