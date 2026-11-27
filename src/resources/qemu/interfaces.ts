import type { ProxmoxTask } from "../../tasks/task.js";
import { throwValidationError } from "../../errors.js";
import type { VmScope } from "./requests.js";
import type { ConfigUpdateOptions } from "./types.js";
import type { NetworkInterfaceConfig } from "./device-types.js";
import { serializeNetwork } from "./devices.js";
import { validateDeviceKey } from "./configuration.js";
import { writeConfig, vacantSlotOptions } from "./config-write.js";

/** Lazy NIC access; creating handles never reads VM configuration. */
export class VMInterfaces {
  /** Creates an inert VM scope.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: VmScope) {}
  /** Returns a validated net0–net31 handle without checking remote existence. */
  get(index: number): VMNetworkInterface {
    return new VMNetworkInterface(this.scope, index);
  }
}
/** Complete native NIC field management; no SDN/firewall control-plane changes are implicit. */
export class VMNetworkInterface {
  private readonly key: string;
  /** Validates a local NIC slot; no I/O.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: VmScope,
    /** Zero-based interface index. */ public readonly index: number,
  ) {
    if (!Number.isSafeInteger(index)) {
      throwValidationError("parameters", "type");
    }
    this.key = `net${index}`;
    validateDeviceKey(this.key, true);
  }
  /** Adds only to a vacant desired-config slot, guarded by the server digest. */
  async add(
    config: NetworkInterfaceConfig,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    const value = serializeNetwork(config);
    const guarded = await vacantSlotOptions(this.scope, this.key, options);
    return writeConfig(this.scope, { [this.key]: value }, guarded);
  }
  /**
   * Replaces the complete NIC compound field. Supply all properties to retain them;
   * omitted properties use native defaults. May hotplug/disconnect networking.
   */
  update(
    config: NetworkInterfaceConfig,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    return writeConfig(
      this.scope,
      { [this.key]: serializeNetwork(config) },
      options,
    );
  }
  /** Removes the NIC configuration; may hot-unplug networking, never changes host bridges. */
  remove(options: ConfigUpdateOptions = {}): Promise<ProxmoxTask | null> {
    return writeConfig(this.scope, { delete: this.key }, options);
  }
}
