import type { SDNMutationOptions } from "./locking.js";
import { responseArray } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import {
  sdnIdentifier,
  sdnPath,
  sdnReadParameters,
  sdnWriteParameters,
  sdnRecord,
  writeNetwork,
} from "./requests.js";
import type {
  NetworkScope,
  SDNRecord,
  SDNReadOptions,
  SDNWriteOptions,
} from "./requests.js";
import { zoneParameters } from "./zone-parameters.js";
import type { ZoneConfiguration, ZoneUpdate } from "./zone-types.js";
/** Cluster zone discovery and pending configuration; never automatically applies changes. */
export class SDNZones {
  /** Retains client scope without opening connections.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: NetworkScope) {}
  /** Lists desired/running/pending zones; native ACL filtering and array limits apply. */
  async list(options: SDNReadOptions = {}): Promise<SDNRecord[]> {
    return responseArray(
      await this.scope.raw.get(sdnPath("zones"), {
        ...options,
        parameters: sdnReadParameters(options),
      }),
      (value) => sdnRecord(value, "zone"),
    );
  }
  /** Creates a lazy zone handle, without testing remote existence. */
  get(id: string): SDNZone {
    return new SDNZone(this.scope, sdnIdentifier(id));
  }
  /** Stages a verified zone definition; never applies cluster configuration. */
  async create(
    config: ZoneConfiguration,
    options: SDNMutationOptions = {},
  ): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    await writeNetwork(
      this.scope,
      "post",
      sdnPath("zones"),
      zoneParameters(config, true),
      options,
    );
  }
}
/** Inert cluster-level zone handle; no permanent node-placement cache. */
export class SDNZone {
  /** Keeps validated local identity; no I/O.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    /** Native zone identifier. */ public readonly id: string,
  ) {
    sdnIdentifier(id);
  }
  /** Reads selected native configuration view, preserving all unknown fields. */
  async config(options: SDNReadOptions = {}): Promise<SDNRecord> {
    return sdnRecord(
      await this.scope.raw.get(sdnPath("zones", this.id), {
        ...options,
        parameters: sdnReadParameters(options),
      }),
      "zone",
    );
  }
  /** Stages compatible fields of the specified existing zone type; digest checks are native. */
  async update(
    config: ZoneUpdate,
    options: SDNWriteOptions = {},
  ): Promise<void> {
    await writeNetwork(
      this.scope,
      "put",
      sdnPath("zones", this.id),
      sdnWriteParameters(options, zoneParameters(config, false), true),
      options,
    );
  }
  /** Explicitly stages zone deletion; never deletes guest data or auto-applies. */
  async delete(options: SDNMutationOptions = {}): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    await writeNetwork(
      this.scope,
      "delete",
      sdnPath("zones", this.id),
      {},
      options,
    );
  }
}
