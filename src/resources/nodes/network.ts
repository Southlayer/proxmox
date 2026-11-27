import { operationParameters, taskResponse } from "../qemu/requests.js";
import { writeNetwork } from "../sdn/requests.js";
import type { NetworkScope } from "../sdn/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
  optionalNumber,
  optionalBoolean,
  validateNodeName,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type {
  HostNetworkInfo,
  HostNetworkConfiguration,
  HostNetworkWriteOptions,
  HostNetworkPending,
} from "./network-types.js";
import {
  hostInterfaceName,
  hostNetworkParameters,
  hostNetworkControls,
} from "./network-validation.js";
import { throwValidationError } from "../../errors.js";

/** Parses native interface responses without fabricating absent per-interface identity. */
function hostNetworkInfo(value: unknown): HostNetworkInfo {
  const data = responseObject(value);
  return {
    iface: optionalText(data, "iface"),
    type: textField(data, "type"),
    method: optionalText(data, "method"),
    method6: optionalText(data, "method6"),
    active: optionalBoolean(data, "active"),
    mtu: optionalNumber(data, "mtu"),
    address: optionalText(data, "address"),
    address6: optionalText(data, "address6"),
    raw: { ...data },
  };
}
/** Explicit host network management. Applying changes can disconnect the node's management interface. */
export class HostNetwork {
  /** Retains validated node and shared scope without network activity.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly node: string,
  ) {
    validateNodeName(node);
  }
  /** Lists native interfaces; default discovery is ACL filtered and has no fabricated pagination. */
  async list(options: ReadOptions = {}): Promise<HostNetworkInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(["nodes", this.node, "network"], options),
      hostNetworkInfo,
    );
  }
  /** Creates a lazy interface handle without proving remote existence. */
  get(iface: string): HostNetworkInterface {
    return new HostNetworkInterface(
      this.scope,
      this.node,
      hostInterfaceName(iface),
    );
  }
  /** Reads desired interfaces plus native changes metadata from the complete response envelope. */
  async pending(options: ReadOptions = {}): Promise<HostNetworkPending> {
    operationParameters(options, {});
    const envelope = responseObject(
      await this.scope.raw.get(["nodes", this.node, "network"], {
        ...options,
        responseEnvelope: true,
      }),
    );
    return {
      interfaces: responseArray(envelope.data, hostNetworkInfo),
      changes: envelope.changes,
    };
  }
  /** Explicitly stages native network configuration; does not reload it or restart networking. */
  async create(
    config: HostNetworkConfiguration,
    options: ReadOptions = {},
  ): Promise<void> {
    operationParameters(options, {});
    const parameters = hostNetworkParameters(config);
    hostInterfaceName(config.iface);
    await writeNetwork(
      this.scope,
      "post",
      ["nodes", this.node, "network"],
      parameters,
      options,
    );
  }
  /**
   * Explicitly reloads host networking. May disconnect management access; arrange out-of-band recovery.
   * @returns The verified native reload UPID; never an implicit restart on configuration writes.
   */
  async apply(options: ReadOptions = {}): Promise<ProxmoxTask> {
    operationParameters(options, {});
    return taskResponse(
      this.scope,
      await this.scope.raw.put(["nodes", this.node, "network"], options),
    );
  }
  /** Explicitly discards all pending host network changes, including other callers' changes. */
  async revertPending(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    await writeNetwork(
      this.scope,
      "delete",
      ["nodes", this.node, "network"],
      {},
      options,
    );
  }
}
/** Lazy host interface handle; all mutations are explicit and potentially operationally sensitive. */
export class HostNetworkInterface {
  /** Validates identity without requests or native existence assumptions.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    private readonly node: string,
    /** Native interface identity. */ public readonly iface: string,
  ) {
    validateNodeName(node);
    hostInterfaceName(iface);
  }
  /** Reads native desired interface configuration; applied/pending distinctions remain in raw metadata. */
  async config(options: ReadOptions = {}): Promise<HostNetworkInfo> {
    operationParameters(options, {});
    return hostNetworkInfo(
      await this.scope.raw.get(
        ["nodes", this.node, "network", this.iface],
        options,
      ),
    );
  }
  /** Stages native interface changes. No digest is exposed by this upstream API; coordinate writers externally. */
  async update(
    config: Omit<HostNetworkConfiguration, "iface">,
    options: HostNetworkWriteOptions = {},
  ): Promise<void> {
    const fields = hostNetworkParameters(config);
    if (fields.iface !== undefined) {
      throwValidationError("parameters", "format");
    }
    await writeNetwork(
      this.scope,
      "put",
      ["nodes", this.node, "network", this.iface],
      hostNetworkControls(options, fields),
      options,
    );
  }
  /** Explicitly stages interface deletion; never reloads host networking. */
  async delete(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    await writeNetwork(
      this.scope,
      "delete",
      ["nodes", this.node, "network", this.iface],
      {},
      options,
    );
  }
}
