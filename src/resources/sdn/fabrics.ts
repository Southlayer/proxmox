import { operationParameters } from "../qemu/requests.js";
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseArray,
  responseObject,
  validateNodeName,
} from "../../shared/data.js";
import type { SDNReadOptions } from "./requests.js";
import { sdnReadParameters } from "./requests.js";
import {
  fabricIdentifier,
  fabricParameters,
  fabricControls,
} from "./fabric-validation.js";
import type {
  FabricConfig,
  FabricNodeConfig,
  FabricWriteOptions,
} from "./fabric-types.js";
/** Native SDN Fabric collection; changes are pending until explicit existing sdn.apply(). */
export class SDNFabrics {
  /** Saves the authenticated native API without reading or applying network state. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists desired/running/pending Fabric records with native pending field placement retained. */
  async list(options: SDNReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "sdn", "fabrics", "fabric"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: sdnReadParameters(options),
      }),
      responseObject,
    );
  }
  /** Returns both native Fabric and node records, preserving version-specific fields. */
  async all(options: SDNReadOptions = {}): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(["cluster", "sdn", "fabrics", "all"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: sdnReadParameters(options),
      }),
    );
  }
  /** Creates an inert Fabric handle; does not acquire a lock or apply configuration. */
  get(id: string): SDNFabric {
    return new SDNFabric(this.raw, fabricIdentifier(id));
  }
  /** Creates pending native configuration explicitly; never changes host kernel parameters or restarts services. */
  create(
    id: string,
    config: FabricConfig,
    options: FabricWriteOptions = {},
  ): Promise<unknown> {
    fabricIdentifier(id);
    const parameters = fabricParameters(config, false);
    return this.raw.post(["cluster", "sdn", "fabrics", "fabric"], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: { ...parameters, ...fabricControls(options, parameters), id },
    });
  }
  /** Lists all node definitions, bounded by the normal native HTTP response limit. */
  async nodes(
    options: SDNReadOptions = {},
  ): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "sdn", "fabrics", "node"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: sdnReadParameters(options),
      }),
      responseObject,
    );
  }
}
/** Native Fabric configuration and node membership. */
export class SDNFabric {
  /** Retains a native validated Fabric identity. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly id: string,
  ) {
    fabricIdentifier(id);
  }
  /** Native Fabric-specific node definitions; handle creation performs no I/O. */
  get nodes(): SDNFabricNodes {
    return new SDNFabricNodes(this.raw, this.id);
  }
  /** Reads desired native Fabric configuration, including native digest. */
  async info(options: ReadOptions = {}): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(
        ["cluster", "sdn", "fabrics", "fabric", this.id],
        options,
      ),
    );
  }
  /** Updates only specified native fields; protocol/zone constraints remain native and apply is separate. */
  configure(
    config: FabricConfig,
    options: FabricWriteOptions = {},
  ): Promise<unknown> {
    const parameters = fabricParameters(config, false);
    return this.raw.put(["cluster", "sdn", "fabrics", "fabric", this.id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...parameters,
        ...fabricControls(options, parameters, true),
      },
    });
  }
  /** Deletes pending Fabric config; pinned delete schema advertises no digest/lock-token controls. */
  delete(options: ReadOptions = {}): Promise<unknown> {
    operationParameters(options, {});
    return this.raw.delete(
      ["cluster", "sdn", "fabrics", "fabric", this.id],
      options,
    );
  }
}
/** Fabric-specific native nodes; node configuration requires additional Sys.Modify privileges. */
export class SDNFabricNodes {
  /** Captures a validated native Fabric scope. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly id: string,
  ) {}
  /** Lists desired/running/pending node definitions within this Fabric. */
  async list(options: SDNReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "sdn", "fabrics", "node", this.id], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: sdnReadParameters(options),
      }),
      responseObject,
    );
  }
  /** Creates an inert native node definition handle. */
  get(node: string): SDNFabricNode {
    validateNodeName(node);
    return new SDNFabricNode(this.raw, this.id, node);
  }
  /** Explicitly creates a pending native node definition; internal WireGuard key handling remains native. */
  create(
    node: string,
    config: FabricNodeConfig,
    options: FabricWriteOptions = {},
  ): Promise<unknown> {
    validateNodeName(node);
    const parameters = fabricParameters(config, true);
    return this.raw.post(["cluster", "sdn", "fabrics", "node", this.id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...parameters,
        ...fabricControls(options, parameters),
        node_id: node,
      },
    });
  }
}
/** Existing node definition in one native Fabric. */
export class SDNFabricNode {
  /** Captures native IDs without contacting infrastructure. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly fabric: string,
    private readonly node: string,
  ) {}
  /** Reads native node definition and config digest. */
  async info(options: ReadOptions = {}): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(
        ["cluster", "sdn", "fabrics", "node", this.fabric, this.node],
        options,
      ),
    );
  }
  /** Updates pending native protocol/node options explicitly. */
  configure(
    config: FabricNodeConfig,
    options: FabricWriteOptions = {},
  ): Promise<unknown> {
    const parameters = fabricParameters(config, true);
    return this.raw.put(
      ["cluster", "sdn", "fabrics", "node", this.fabric, this.node],
      {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: {
          ...parameters,
          ...fabricControls(options, parameters, true),
        },
      },
    );
  }
  /** Removes only the native pending definition; existing native apply remains separate. */
  delete(options: ReadOptions = {}): Promise<unknown> {
    operationParameters(options, {});
    return this.raw.delete(
      ["cluster", "sdn", "fabrics", "node", this.fabric, this.node],
      options,
    );
  }
}
