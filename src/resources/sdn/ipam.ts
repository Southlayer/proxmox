import type { SDNMutationOptions } from "./locking.js";
import { operationParameters } from "../qemu/requests.js";
import {
  sdnIdentifier,
  sdnPath,
  sdnRecord,
  sdnWriteParameters,
  writeNetwork,
} from "./requests.js";
import type { NetworkScope, SDNRecord, SDNWriteOptions } from "./requests.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
  optionalNumber,
  validateVmid,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { validateIP, validateMAC, parseNetwork } from "../../shared/network.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";

/** Native backend configuration; credentials are sensitive and never logged. */
export type IPAMSettings =
  | {
      /** Built-in PVE IPAM. */
      type: "pve";
    }
  | {
      /** Native NetBox backend. */ type: "netbox";
      /** Trusted backend URL used by PVE, not fetched by the SDK. */ url: string;
      /** Sensitive backend token. */ token: string;
      /** Optional certificate fingerprint. */ fingerprint?: string;
    }
  | {
      /** Native phpIPAM backend. */ type: "phpipam";
      /** Trusted backend URL. */ url: string;
      /** Sensitive backend token. */ token: string;
      /** Native section identifier. */ section: number;
      /** Optional certificate fingerprint. */ fingerprint?: string;
    };
/** Native backend settings with an explicit creation identity. */
export type IPAMConfiguration = IPAMSettings & {
  /** Native backend identifier. */
  id: string;
};
/** Allocation evidence from the built-in PVE IPAM status endpoint. */
export interface IPAMAllocation {
  /** Assigned IP address. */
  ip: string;
  /** Native zone identifier. */
  zone: string;
  /** Native VNet identifier. */
  vnet: string;
  /** Native subnet CIDR. */
  subnet: string;
  /** Associated MAC address, if reported. */
  mac?: string | undefined;
  /** Associated VMID, if reported. */
  vmid?: number | undefined;
  /** Complete native allocation evidence, not a locally computed reservation. */
  raw: Readonly<Record<string, unknown>>;
}
/** Validates backend secrets/URLs without ever exposing them in errors. */
function ipamParameters(
  config: IPAMSettings & {
    /** Creation identity, absent on update. */ id?: string;
  },
  create: boolean,
): Record<string, string | number | boolean> {
  const parameters = operationParameters(
    config,
    {
      id: "string",
      type: ["pve", "netbox", "phpipam"],
      url: "string",
      token: "string",
      section: "integer",
      fingerprint: "string",
    },
    false,
  );
  if (!["pve", "netbox", "phpipam"].includes(String(parameters.type))) {
    throwValidationError("parameters", "required");
  }
  if (parameters.type === "pve") {
    if (Object.keys(parameters).some((key) => !["id", "type"].includes(key))) {
      throwValidationError("parameters", "format");
    }
  } else {
    if (
      typeof parameters.url !== "string" ||
      typeof parameters.token !== "string" ||
      !/^\S+$/.test(parameters.token)
    ) {
      throwValidationError("parameters", "required");
    }
    let url: URL;
    try {
      url = new URL(parameters.url);
    } catch {
      throwValidationError("parameters", "format");
    }
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.hash ||
      url.search
    ) {
      throwValidationError("parameters", "format");
    }
    if (parameters.type === "phpipam" && parameters.section === undefined) {
      throwValidationError("parameters", "required");
    }
    if (parameters.type === "netbox" && parameters.section !== undefined) {
      throwValidationError("parameters", "format");
    }
  }
  if (
    parameters.fingerprint !== undefined &&
    !/^(?:[a-f0-9]{2}:){31}[a-f0-9]{2}$/i.test(String(parameters.fingerprint))
  ) {
    throwValidationError("parameters", "format");
  }
  if (create) {
    parameters.ipam = sdnIdentifier(config.id as string, "ipam");
  } else if (parameters.id !== undefined) {
    throwValidationError("parameters", "format");
  }
  delete parameters.id;
  if (!create) {
    delete parameters.type;
  }
  return parameters;
}
/** Validates allocation evidence; native status is ACL filtered and not a complete reservation ledger. */
function allocation(value: unknown): IPAMAllocation {
  const data = responseObject(value);
  const ip = textField(data, "ip");
  const subnet = textField(data, "subnet");
  try {
    validateIP(ip);
    parseNetwork(subnet);
  } catch {
    throw new ProxmoxResponseError();
  }
  return {
    ip,
    subnet,
    zone: textField(data, "zone"),
    vnet: textField(data, "vnet"),
    mac: optionalText(data, "mac"),
    vmid: optionalNumber(data, "vmid"),
    raw: { ...data },
  };
}
/** Native IPAM backend discovery and configuration; contains no independent IPAM database. */
export class SDNIPAMs {
  /** Retains existing authenticated scope without discovery.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: NetworkScope) {}
  /** Lists ACL-filtered native backends, without requesting external backend URLs. */
  async list(options: ReadOptions = {}): Promise<SDNRecord[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(sdnPath("ipams"), options),
      (value) => sdnRecord(value, "ipam"),
    );
  }
  /** Creates a lazy native backend handle. */
  get(id: string): SDNIPAM {
    return new SDNIPAM(this.scope, sdnIdentifier(id, "ipam"));
  }
  /** Explicitly configures a native backend, without installing services or SDK dependencies. */
  async create(
    config: IPAMConfiguration,
    options: SDNMutationOptions = {},
  ): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    await writeNetwork(
      this.scope,
      "post",
      sdnPath("ipams"),
      ipamParameters(config, true),
      options,
    );
  }
}
/** One native backend handle, preserving server-side allocation/concurrency semantics. */
export class SDNIPAM {
  /** Validates local identity, without connecting to the backend.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    /** Native IPAM backend ID. */ public readonly id: string,
  ) {
    sdnIdentifier(id, "ipam");
  }
  /** Reads native configuration; raw may contain sensitive backend data. */
  async config(options: ReadOptions = {}): Promise<SDNRecord> {
    operationParameters(options, {});
    return sdnRecord(
      await this.scope.raw.get(sdnPath("ipams", this.id), options),
      "ipam",
    );
  }
  /** Lists built-in PVE DHCP-zone allocations only; external backends have no verified status API. */
  async allocations(options: ReadOptions = {}): Promise<IPAMAllocation[]> {
    operationParameters(options, {});
    if (this.id !== "pve") {
      throwValidationError("parameters", "format");
    }
    return responseArray(
      await this.scope.raw.get(sdnPath("ipams", this.id, "status"), options),
      allocation,
    );
  }
  /** Updates verified backend fields with optional digest; never retries or logs backend credentials. */
  async update(
    config: IPAMSettings,
    options: SDNWriteOptions = {},
  ): Promise<void> {
    await writeNetwork(
      this.scope,
      "put",
      sdnPath("ipams", this.id),
      sdnWriteParameters(options, ipamParameters(config, false), true),
      options,
    );
  }
  /** Explicitly removes backend configuration; native reference checks remain authoritative. */
  async delete(options: SDNMutationOptions = {}): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    await writeNetwork(
      this.scope,
      "delete",
      sdnPath("ipams", this.id),
      {},
      options,
    );
  }
}
/** Explicit VNet IP/MAC mappings using verified native mutation endpoints. */
export class SDNAddresses {
  /** Retains native VNet scope without reading or allocating an IP.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly vnet: string,
  ) {
    sdnIdentifier(vnet);
  }
  /** Reserves/assigns an explicit address through native IPAM; no local free-address guess. */
  async assign(
    config: {
      /** Explicit requested IP. */ ip: string;
      /** Associated MAC. */ mac: string;
    },
    options: ReadOptions = {},
  ): Promise<void> {
    operationParameters(options, {});
    const parameters = operationParameters(
      config,
      { ip: "string", mac: "string" },
      false,
    );
    validateIP(config.ip);
    validateMAC(config.mac);
    await writeNetwork(
      this.scope,
      "post",
      sdnPath("vnets", this.vnet, "ips"),
      parameters,
      options,
    );
  }
  /** Explicitly replaces a MAC's native mapping; upstream manages restoration on failure. */
  async update(
    config: {
      /** Replacement IP. */ ip: string;
      /** Existing MAC. */ mac: string;
      /** Optional VM association. */ vmid?: number;
    },
    options: ReadOptions = {},
  ): Promise<void> {
    operationParameters(options, {});
    const parameters = operationParameters(
      config,
      { ip: "string", mac: "string", vmid: "integer" },
      false,
    );
    validateIP(config.ip);
    validateMAC(config.mac);
    if (config.vmid !== undefined) {
      validateVmid(config.vmid);
    }
    await writeNetwork(
      this.scope,
      "put",
      sdnPath("vnets", this.vnet, "ips"),
      parameters,
      options,
    );
  }
  /** Explicitly releases an IP/MAC association; never used for automatic cleanup. */
  async release(
    config: {
      /** IP to release. */ ip: string;
      /** Associated MAC. */ mac: string;
    },
    options: ReadOptions = {},
  ): Promise<void> {
    operationParameters(options, {});
    const parameters = operationParameters(
      config,
      { ip: "string", mac: "string" },
      false,
    );
    validateIP(config.ip);
    validateMAC(config.mac);
    await writeNetwork(
      this.scope,
      "delete",
      sdnPath("vnets", this.vnet, "ips"),
      parameters,
      options,
    );
  }
}
