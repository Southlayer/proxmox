import type { SDNMutationOptions } from "./locking.js";
import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import { responseArray, responseObject, textField } from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { networkInteger } from "../../shared/network.js";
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
import { SDNSubnets } from "./subnets.js";
import { SDNAddresses } from "./ipam.js";
import { Firewall } from "../firewall/firewall.js";

/** Native VNet configuration, cluster-scoped rather than node-owned. */
export interface VNetConfiguration {
  /** Native 2–8 character VNet ID. */
  id: string;
  /** Existing zone; its type determines tag semantics. */
  zone: string;
  /** Display alias; not an interface identifier. */
  alias?: string;
  /** VLAN tag or VXLAN VNI; native zone type determines bounds. */
  tag?: number;
  /** Explicit VLAN-aware bridge configuration. */
  vlanaware?: boolean;
  /** Explicit native bridge port isolation. */
  "isolate-ports"?: boolean;
}
/** Validates native VNet fields, without discovering its zone more than once per mutation. */
function vnetParameters(
  config: Partial<VNetConfiguration>,
  create: boolean,
): Record<string, string | number | boolean> {
  requireRecord(config, "parameters");
  const { id, ...fields } = config;
  const parameters = operationParameters(
    fields,
    {
      zone: "string",
      alias: "string",
      tag: "integer",
      vlanaware: "boolean",
      "isolate-ports": "boolean",
    },
    false,
  );
  if (parameters.zone !== undefined) {
    sdnIdentifier(String(parameters.zone));
  }
  if (
    parameters.alias !== undefined &&
    (typeof parameters.alias !== "string" ||
      parameters.alias.length > 256 ||
      /[\r\n\0]/.test(parameters.alias))
  ) {
    throwValidationError("parameters", "format");
  }
  if (parameters.tag !== undefined) {
    networkInteger(parameters.tag, 1, 16777215);
  }
  if (create) {
    parameters.vnet = sdnIdentifier(id as string);
    parameters.type = "vnet";
    if (parameters.zone === undefined) {
      throwValidationError("parameters", "required");
    }
  } else if (id !== undefined) {
    throwValidationError("parameters", "format");
  }
  return parameters;
}
/** Verifies zone-specific tag bounds using one explicit desired-zone read. */
async function validateZoneTag(
  scope: NetworkScope,
  zone: string,
  tag: number | undefined,
  options: ReadOptions,
): Promise<void> {
  if (tag === undefined) {
    return;
  }
  const data = responseObject(
    await scope.raw.get(
      sdnPath("zones", sdnIdentifier(zone)),
      options.signal === undefined ? {} : { signal: options.signal },
    ),
  );
  const type = textField(data, "type");
  if (type === "vlan" || type === "qinq") {
    networkInteger(tag, 1, 4094);
  } else if (type === "simple") {
    throwValidationError("parameters", "format");
  }
}
/** Cluster-wide VNet discovery and explicit pending configuration mutations. */
export class SDNVNets {
  /** Shares client access with no implicit discovery.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: NetworkScope) {}
  /** Lists native VNet arrays with no fabricated pagination. */
  async list(options: SDNReadOptions = {}): Promise<SDNRecord[]> {
    return responseArray(
      await this.scope.raw.get(sdnPath("vnets"), {
        ...options,
        parameters: sdnReadParameters(options),
      }),
      (value) => sdnRecord(value, "vnet"),
    );
  }
  /** Creates an inert cluster VNet handle. */
  get(id: string): SDNVNet {
    return new SDNVNet(this.scope, sdnIdentifier(id));
  }
  /** Stages a VNet after validating its tag against the zone type; never applies changes. */
  async create(
    config: VNetConfiguration,
    options: SDNMutationOptions = {},
  ): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    const parameters = vnetParameters(config, true);
    await validateZoneTag(this.scope, config.zone, config.tag, options);
    await writeNetwork(
      this.scope,
      "post",
      sdnPath("vnets"),
      parameters,
      options,
    );
  }
}
/** Lazy cluster VNet handle; zone node restrictions control deployment placement. */
export class SDNVNet {
  private firewallResource?: Firewall;
  /** Lazy native VNet forwarding firewall; effectiveness depends on native nftables/backend support. */
  get firewall(): Firewall {
    return (this.firewallResource ??= new Firewall(
      this.scope,
      sdnPath("vnets", this.id, "firewall"),
      "vnet",
    ));
  }
  private addressesResource?: SDNAddresses;
  /** Explicit native IP/MAC assignment operations; no implicit reservations. */
  get addresses(): SDNAddresses {
    return (this.addressesResource ??= new SDNAddresses(this.scope, this.id));
  }
  private subnetResource?: SDNSubnets;
  /** Native subnet collection, lazily constructed without requests. */
  get subnets(): SDNSubnets {
    return (this.subnetResource ??= new SDNSubnets(this.scope, this.id));
  }
  /** Retains local identity without querying zone or node placement.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    /** Native VNet ID. */ public readonly id: string,
  ) {
    sdnIdentifier(id);
  }
  /** Reads native configuration and pending metadata without changing it. */
  async config(options: SDNReadOptions = {}): Promise<SDNRecord> {
    return sdnRecord(
      await this.scope.raw.get(sdnPath("vnets", this.id), {
        ...options,
        parameters: sdnReadParameters(options),
      }),
      "vnet",
    );
  }
  /** Stages partial fields with optional native digest. Tag validation reads current zone only when needed. */
  async update(
    config: Partial<Omit<VNetConfiguration, "id">>,
    options: SDNWriteOptions = {},
  ): Promise<void> {
    const parameters = vnetParameters(config, false);
    const controls = sdnWriteParameters(options, parameters, true);
    if (config.tag !== undefined) {
      const zone =
        config.zone ??
        textField(
          (
            await this.config(
              options.signal === undefined ? {} : { signal: options.signal },
            )
          ).raw as Record<string, unknown>,
          "zone",
        );
      await validateZoneTag(this.scope, zone, config.tag, options);
    }
    await writeNetwork(
      this.scope,
      "put",
      sdnPath("vnets", this.id),
      controls,
      options,
    );
  }
  /** Explicitly stages VNet deletion; no apply or guest NIC cleanup is automatic. */
  async delete(options: SDNMutationOptions = {}): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    await writeNetwork(
      this.scope,
      "delete",
      sdnPath("vnets", this.id),
      {},
      options,
    );
  }
}
