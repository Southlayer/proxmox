import {
  validateIP,
  validateMAC,
  parseNetwork,
  networkList,
  networkInteger,
} from "../../shared/network.js";
import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import type { Parameters } from "../../core/transport.js";
import { sdnIdentifier } from "./requests.js";
import type { ZoneConfiguration, ZoneUpdate } from "./zone-types.js";
/** Native per-type writable fields verified against the pinned plugin schemas. */
const ZONE_FIELDS = {
  simple: { dhcp: ["dnsmasq"], "dedicated-vrf": "boolean" },
  vlan: { bridge: "string", "bridge-disable-mac-learning": "boolean" },
  qinq: {
    bridge: "string",
    tag: "integer",
    "vlan-protocol": ["802.1q", "802.1ad"],
    "bridge-disable-mac-learning": "boolean",
  },
  vxlan: { peers: "string", "vxlan-port": "integer" },
  evpn: {
    controller: "string",
    "vrf-vxlan": "integer",
    exitnodes: "string",
    "exitnodes-local-routing": "boolean",
    "exitnodes-primary": "string",
    "advertise-subnets": "boolean",
    "rt-import": "string",
    mac: "string",
    "disable-arp-nd-suppression": "boolean",
    "vxlan-port": "integer",
  },
} as const;
/** Validates/serializes a zone; update requires explicit existing type but does not send it. */
export function zoneParameters(
  config: ZoneConfiguration | ZoneUpdate,
  create: boolean,
): Parameters {
  requireRecord(config, "parameters");
  const type = config.type;
  if (type === undefined || !Object.hasOwn(ZONE_FIELDS, type)) {
    throwValidationError("parameters", "format");
  }
  const { id, nodes, ...fields } = config;
  const native: Record<string, unknown> = {
    ...fields,
    ...(nodes === undefined ? {} : { nodes: networkList(nodes, "node") }),
  };
  if (native.peers !== undefined) {
    native.peers = networkList(native.peers, "ip");
  }
  if (native.exitnodes !== undefined) {
    native.exitnodes = networkList(native.exitnodes, "node");
  }
  const route = native.route;
  delete native.route;
  const parameters = operationParameters(
    native,
    {
      type: [type],
      nodes: "string",
      mtu: "integer",
      ipam: "string",
      dns: "string",
      reversedns: "string",
      dnszone: "string",
      ...ZONE_FIELDS[type],
    },
    false,
  );
  validateZoneValues(parameters);
  if (route !== undefined) {
    if (
      type !== "simple" ||
      parameters["dedicated-vrf"] !== true ||
      !Array.isArray(route) ||
      route.length === 0 ||
      route.length > 256
    ) {
      throwValidationError("parameters", "format");
    }
    const routes = route.map(staticRoute);
    if (create) {
      return {
        ...parameters,
        route: routes,
        zone: sdnIdentifier(id as string),
      };
    }
    if (id !== undefined) {
      throwValidationError("parameters", "format");
    }
    delete parameters.type;
    return { ...parameters, route: routes };
  }
  if (create) {
    for (const key of requiredZoneFields(type)) {
      if (parameters[key] === undefined || parameters[key] === "") {
        throwValidationError("parameters", "required");
      }
    }
    return { ...parameters, zone: sdnIdentifier(id as string) };
  }
  if (id !== undefined) {
    throwValidationError("parameters", "format");
  }
  delete parameters.type;
  return parameters;
}
/** Serializes one verified route compound after family and delimiter validation. */
function staticRoute(value: unknown): string {
  const fields = operationParameters(
    value,
    { prefix: "string", via: "string", iface: "string", distance: "integer" },
    false,
  );
  if (typeof fields.prefix !== "string") {
    throwValidationError("parameters", "required");
  }
  const network = parseNetwork(fields.prefix);
  if (fields.via === undefined && fields.iface === undefined) {
    throwValidationError("parameters", "required");
  }
  if (
    fields.via !== undefined &&
    (typeof fields.via !== "string" ||
      validateIP(fields.via) !== network.family)
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    fields.iface !== undefined &&
    (typeof fields.iface !== "string" ||
      !/^[a-z0-9_.:-]{1,15}$/i.test(fields.iface))
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    typeof fields.via === "string" &&
    /^fe[89ab]/i.test(fields.via) &&
    fields.iface === undefined
  ) {
    throwValidationError("parameters", "required");
  }
  if (fields.distance !== undefined) {
    networkInteger(fields.distance, 1, 255);
  }
  return Object.entries(fields)
    .map(([key, field]) => `${key}=${field}`)
    .join(",");
}
/** Required fields come from each pinned native zone plugin, not guessed defaults. */
function requiredZoneFields(
  type: ZoneConfiguration["type"],
): readonly string[] {
  if (type === "vlan") {
    return ["bridge"];
  }
  if (type === "qinq") {
    return ["bridge", "tag"];
  }
  if (type === "vxlan") {
    return ["peers"];
  }
  if (type === "evpn") {
    return ["controller", "vrf-vxlan"];
  }
  return [];
}

/** Validates native numeric bounds and reference identifiers without changing parameters. */
function validateZoneValues(
  parameters: Record<string, string | number | boolean>,
): void {
  if (parameters.mtu !== undefined) {
    networkInteger(parameters.mtu, 68, 65535);
  }
  if (parameters.tag !== undefined) {
    networkInteger(parameters.tag, 1, 4094);
  }
  if (parameters["vrf-vxlan"] !== undefined) {
    networkInteger(parameters["vrf-vxlan"], 1, 16777215);
  }
  if (parameters["vxlan-port"] !== undefined) {
    networkInteger(parameters["vxlan-port"], 1, 65535);
  }
  if (parameters.mac !== undefined) {
    validateMAC(String(parameters.mac));
  }
  for (const key of [
    "bridge",
    "controller",
    "ipam",
    "dns",
    "reversedns",
    "exitnodes-primary",
  ]) {
    if (parameters[key] !== undefined) {
      sdnIdentifier(String(parameters[key]), "controller");
    }
  }
}
