import type { SDNMutationOptions } from "./locking.js";
import { responseArray } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { networkInteger, networkList } from "../../shared/network.js";
import {
  sdnIdentifier,
  sdnRecord,
  sdnPath,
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
import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";

/** Verified native BGP/EVPN controller definition; no protocol engine in the SDK. */
export type ControllerSettings = {
  /** BGP Autonomous System number, 0–4294967295. */
  asn: number;
  /** Explicit peer addresses. */
  peers?: readonly string[];
} & (
  | {
      /** Native BGP controller. */ type: "bgp";
      /** Node where BGP runs. */ node: string;
      /** Enable eBGP explicitly. */ ebgp?: boolean;
      /** eBGP hop limit. */ "ebgp-multihop"?: number;
      /** Loopback interface. */ loopback?: string;
      /** Permit equal-length AS paths. */ "bgp-multipath-as-path-relax"?: boolean;
    }
  | {
      /** Native EVPN controller. */ type: "evpn";
      /** Deployment node restrictions. */ nodes?: readonly string[];
      /** Native BGP mode, no implicit routing. */ "bgp-mode"?:
        "auto" | "external" | "internal";
      /** Peer group name. */ "peer-group-name"?: string;
      /** eBGP hop limit. */ "ebgp-multihop"?: number;
    }
);
/** Native controller settings with an explicit creation identity. */
export type ControllerConfiguration = ControllerSettings & {
  /** Native controller identifier, 2–64 characters. */
  id: string;
};
/** Validates compatible controller fields and serializes peer/node lists once. */
function controllerParameters(
  config: ControllerSettings & {
    /** Creation identity, absent on update. */ id?: string;
  },
  create: boolean,
): Record<string, string | number | boolean> {
  requireRecord(config, "parameters");
  const fields: Record<string, unknown> = { ...config };
  const id = fields.id;
  delete fields.id;
  if (fields.type !== "bgp" && fields.type !== "evpn") {
    throwValidationError("parameters", "format");
  }
  if (fields.peers !== undefined) {
    fields.peers = networkList(fields.peers, "ip");
  }
  if (fields.nodes !== undefined) {
    fields.nodes = networkList(fields.nodes, "node");
  }
  const rules =
    fields.type === "bgp"
      ? ({
          node: "string",
          ebgp: "boolean",
          loopback: "string",
          "bgp-multipath-as-path-relax": "boolean",
        } as const)
      : ({
          nodes: "string",
          "bgp-mode": ["auto", "external", "internal"],
          "peer-group-name": "string",
        } as const);
  const parameters = operationParameters(
    fields,
    {
      type: [fields.type],
      asn: "integer",
      peers: "string",
      "ebgp-multihop": "integer",
      ...rules,
    },
    false,
  );
  networkInteger(parameters.asn, 0, 4294967295);
  if (
    fields.type === "bgp" &&
    (parameters.node === undefined || parameters.peers === undefined)
  ) {
    throwValidationError("parameters", "required");
  }
  if (parameters.node !== undefined) {
    networkList([parameters.node], "node");
  }
  if (parameters["ebgp-multihop"] !== undefined) {
    networkInteger(parameters["ebgp-multihop"], 1, 255);
  }
  if (create) {
    parameters.controller = sdnIdentifier(id as string, "controller");
  } else if (id !== undefined) {
    throwValidationError("parameters", "format");
  } else {
    delete parameters.type;
  }
  return parameters;
}
/** Explicit cluster controller configuration, not a BGP/EVPN operational routing engine. */
export class SDNControllers {
  /** Retains shared scope without network activity.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: NetworkScope) {}
  /** Lists native desired/running/pending controllers, without creating handles for each row. */
  async list(options: SDNReadOptions = {}): Promise<SDNRecord[]> {
    return responseArray(
      await this.scope.raw.get(sdnPath("controllers"), {
        ...options,
        parameters: sdnReadParameters(options),
      }),
      (value) => sdnRecord(value, "controller"),
    );
  }
  /** Returns an inert controller handle. */
  get(id: string): SDNController {
    return new SDNController(this.scope, sdnIdentifier(id, "controller"));
  }
  /** Stages a native controller; does not apply shared configuration. */
  async create(
    config: ControllerConfiguration,
    options: SDNMutationOptions = {},
  ): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    await writeNetwork(
      this.scope,
      "post",
      sdnPath("controllers"),
      controllerParameters(config, true),
      options,
    );
  }
}
/** Lazy controller handle with explicit native writes. */
export class SDNController {
  /** Validates identity without querying remote configuration.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    /** Native controller ID. */ public readonly id: string,
  ) {
    sdnIdentifier(id, "controller");
  }
  /** Reads native selected-view controller data and digest. */
  async config(options: SDNReadOptions = {}): Promise<SDNRecord> {
    return sdnRecord(
      await this.scope.raw.get(sdnPath("controllers", this.id), {
        ...options,
        parameters: sdnReadParameters(options),
      }),
      "controller",
    );
  }
  /** Updates verified fields of the specified type; use digest for optimistic concurrency. */
  async update(
    config: ControllerSettings,
    options: SDNWriteOptions = {},
  ): Promise<void> {
    await writeNetwork(
      this.scope,
      "put",
      sdnPath("controllers", this.id),
      sdnWriteParameters(options, controllerParameters(config, false), true),
      options,
    );
  }
  /** Explicitly stages controller removal; never applies configuration. */
  async delete(options: SDNMutationOptions = {}): Promise<void> {
    operationParameters(options, { lockToken: "string" });
    await writeNetwork(
      this.scope,
      "delete",
      sdnPath("controllers", this.id),
      {},
      options,
    );
  }
}
