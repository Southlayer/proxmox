import type { SDNMutationOptions } from "./locking.js";
import { operationParameters } from "../qemu/requests.js";
import {
  parseNetwork,
  addressInNetwork,
  addressInteger,
  validateIP,
} from "../../shared/network.js";
import { responseArray } from "../../shared/data.js";
import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import type { Parameters } from "../../core/transport.js";
import {
  sdnIdentifier,
  sdnPath,
  sdnRecord,
  sdnReadParameters,
  sdnWriteParameters,
  writeNetwork,
} from "./requests.js";
import type {
  NetworkScope,
  SDNReadOptions,
  SDNWriteOptions,
  SDNRecord,
} from "./requests.js";

/** One explicit native DHCP pool, within the subnet and inclusive at both ends. */
export interface DHCPRange {
  /** First allocatable address. */
  start: string;
  /** Last allocatable address. */
  end: string;
}
/** Native IPv4/IPv6 subnet definition; no global uniqueness or private-only policy. */
export interface SubnetConfiguration {
  /** Canonical CIDR, including public IPv4/IPv6 networks. */
  cidr: string;
  /** Gateway of matching family, normally inside the subnet; IPv4 /32 permits point-to-point outside gateway. */
  gateway?: string;
  /** Explicit masquerading; never enabled automatically. */
  snat?: boolean;
  /** DNS zone prefix under the zone's configured DNS domain. */
  dnszoneprefix?: string;
  /** DHCP DNS server, matching subnet family. */
  "dhcp-dns-server"?: string;
  /** Ordered, non-overlapping native DHCP ranges. */
  dhcpRanges?: readonly DHCPRange[];
}
/** Validates DHCP ranges and serializes the native repeated compound properties. */
function dhcpRanges(ranges: readonly DHCPRange[], cidr: string): string[] {
  if (!Array.isArray(ranges) || ranges.length === 0 || ranges.length > 256) {
    throwValidationError("parameters", "range");
  }
  const network = parseNetwork(cidr);
  const intervals: {
    /** Inclusive first address. */ start: bigint;
    /** Inclusive last address. */ end: bigint;
  }[] = [];
  const values: string[] = [];
  for (const range of ranges) {
    operationParameters(range, { start: "string", end: "string" }, false);
    if (
      !addressInNetwork(range.start, network) ||
      !addressInNetwork(range.end, network)
    ) {
      throwValidationError("parameters", "range");
    }
    const start = addressInteger(range.start);
    const end = addressInteger(range.end);
    if (
      end < start ||
      intervals.some(
        (previous) => start <= previous.end && end >= previous.start,
      )
    ) {
      throwValidationError("parameters", "range");
    }
    intervals.push({ start, end });
    values.push(`start-address=${range.start},end-address=${range.end}`);
  }
  return values;
}
/** Validates subnet addresses against the native point-to-point and family rules. */
function subnetParameters(config: SubnetConfiguration): Parameters {
  requireRecord(config, "parameters");
  const { cidr, dhcpRanges: ranges, ...fields } = config;
  const network = parseNetwork(cidr);
  const parameters = operationParameters(
    fields,
    {
      gateway: "string",
      snat: "boolean",
      dnszoneprefix: "string",
      "dhcp-dns-server": "string",
    },
    false,
  );
  if (
    config.gateway !== undefined &&
    (validateIP(config.gateway) !== network.family ||
      (!addressInNetwork(config.gateway, network) &&
        !(network.family === 4 && network.prefix === 32)))
  ) {
    throwValidationError("parameters", "range");
  }
  if (
    config["dhcp-dns-server"] !== undefined &&
    validateIP(config["dhcp-dns-server"]) !== network.family
  ) {
    throwValidationError("parameters", "format");
  }
  return {
    ...parameters,
    ...(ranges === undefined ? {} : { "dhcp-range": dhcpRanges(ranges, cidr) }),
  };
}
/** Validates native stored subnet IDs without allowing path/compound injection. */
function subnetIdentifier(id: string): string {
  if (typeof id !== "string") {
    throwValidationError("parameters", "type");
  }
  if (id.includes("/")) {
    throwValidationError("parameters", "format");
  }
  const match = /^([a-z][a-z0-9]{1,7})-(.+)-(\d+)$/i.exec(id);
  if (!match) {
    throwValidationError("parameters", "format");
  }
  parseNetwork(`${match[2]}/${match[3]}`);
  return id;
}
/** VNet-scoped subnet configurations; native identity remains zone/CIDR based. */
export class SDNSubnets {
  /** Retains validated VNet identity without querying it.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly vnet: string,
  ) {
    sdnIdentifier(vnet);
  }
  /** Lists selected native subnet view; no fabricated pagination or reservations. */
  async list(options: SDNReadOptions = {}): Promise<SDNRecord[]> {
    return responseArray(
      await this.scope.raw.get(sdnPath("vnets", this.vnet, "subnets"), {
        ...options,
        parameters: sdnReadParameters(options),
      }),
      (value) => sdnRecord(value, "subnet"),
    );
  }
  /** Restores a handle from a stored native zone-address-prefix ID, without a request. */
  get(id: string): SDNSubnet {
    return new SDNSubnet(this.scope, this.vnet, subnetIdentifier(id));
  }
  /** Explicitly stages one subnet. Native routing/IPAM overlap restrictions remain authoritative. */
  async create(
    config: SubnetConfiguration,
    options: SDNMutationOptions = {},
  ): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    const parameters = subnetParameters(config);
    await writeNetwork(
      this.scope,
      "post",
      sdnPath("vnets", this.vnet, "subnets"),
      { ...parameters, subnet: config.cidr, type: "subnet" },
      options,
    );
  }
}
/** Lazy subnet handle, including native digest-protected configuration changes. */
export class SDNSubnet {
  /** Keeps local identity; does not reserve addresses or prove remote existence.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly vnet: string,
    /** Native stored zone-address-prefix identity from list(). */ public readonly id: string,
  ) {
    sdnIdentifier(vnet);
    subnetIdentifier(id);
  }
  /** Reads desired/running/pending subnet data. */
  async config(options: SDNReadOptions = {}): Promise<SDNRecord> {
    return sdnRecord(
      await this.scope.raw.get(
        sdnPath("vnets", this.vnet, "subnets", this.id),
        { ...options, parameters: sdnReadParameters(options) },
      ),
      "subnet",
    );
  }
  /** Updates a subnet with its CIDR supplied for local family/membership validation; CIDR is not rewritten. */
  async update(
    config: SubnetConfiguration,
    options: SDNWriteOptions = {},
  ): Promise<void> {
    const supplied = parseNetwork(config.cidr);
    const existing = parseNetwork(
      this.id.replace(/^[^-]+-/, "").replace(/-(\d+)$/, "/$1"),
    );
    if (
      supplied.network !== existing.network ||
      supplied.prefix !== existing.prefix ||
      supplied.family !== existing.family
    ) {
      throwValidationError("parameters", "format");
    }
    await writeNetwork(
      this.scope,
      "put",
      sdnPath("vnets", this.vnet, "subnets", this.id),
      sdnWriteParameters(options, subnetParameters(config), true),
      options,
    );
  }
  /** Explicitly stages subnet removal; backend allocation effects are native and require coordination. */
  async delete(options: SDNMutationOptions = {}): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    await writeNetwork(
      this.scope,
      "delete",
      sdnPath("vnets", this.vnet, "subnets", this.id),
      {},
      options,
    );
  }
}
