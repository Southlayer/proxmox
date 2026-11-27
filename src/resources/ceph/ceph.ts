import { CephFilesystems } from "./filesystems.js";
import { CephPools } from "./pools.js";
import { CephFlags } from "./flags.js";
import { CephOSDs } from "./osds.js";
import { CephDaemons } from "./daemons.js";
import { operationParameters } from "../qemu/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  validateNodeName,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { parseNetwork } from "../../shared/network.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { cephPath, cephWrite, readCephSafety } from "./requests.js";
import type { CephScope } from "./requests.js";
import { parseCephStatus, parseCephRelease } from "./status.js";
import type {
  CephStatus,
  CephMetrics,
  CephPlacementGroups,
  CephRelease,
  CephInitialization,
  CephSafety,
} from "./types.js";

/** Native node-scoped administration of a distributed Ceph cluster. No CLI, SSH or protocol engine. */
export class Ceph {
  private filesystemsResource?: CephFilesystems;
  /** Lazy native CephFS/pool associations and explicit lifecycle; no mounts or pool changes occur on access. */
  get filesystems(): CephFilesystems {
    return (this.filesystemsResource ??= new CephFilesystems(this.scope));
  }

  private poolsResource?: CephPools;
  /** Lazy native pool management, separate from Proxmox storage registration. */
  get pools(): CephPools {
    return (this.poolsResource ??= new CephPools(this.scope));
  }

  private flagsResource?: CephFlags;
  /** Lazy cluster-wide flags; no recovery/scrub suppression or automatic restoration occurs. */
  get flags(): CephFlags {
    return (this.flagsResource ??= new CephFlags(this.scope));
  }

  private osdsResource?: CephOSDs;
  /** Lazy OSD/CRUSH topology and explicit device operations; no disks are probed or initialized on access. */
  get osds(): CephOSDs {
    return (this.osdsResource ??= new CephOSDs(this.scope));
  }

  private monitorsResource?: CephDaemons<"mon">;
  private managersResource?: CephDaemons<"mgr">;
  private metadataResource?: CephDaemons<"mds">;
  /** Lazy native monitor management; no quorum changes occur on access. */
  get monitors(): CephDaemons<"mon"> {
    return (this.monitorsResource ??= new CephDaemons(this.scope, "mon"));
  }
  /** Lazy manager management; never automatically removes the active manager. */
  get managers(): CephDaemons<"mgr"> {
    return (this.managersResource ??= new CephDaemons(this.scope, "mgr"));
  }
  /** Lazy CephFS metadata daemon management; no filesystem or pool creation is implicit. */
  get metadataServers(): CephDaemons<"mds"> {
    return (this.metadataResource ??= new CephDaemons(this.scope, "mds"));
  }

  /** Retains the requesting node and existing client dependencies without probing Ceph.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: CephScope) {
    validateNodeName(scope.node);
  }
  /** Reads distributed Ceph status; missing health is unknown, never HEALTH_OK.
   * @throws {ProxmoxError} Uninitialized/uninstalled Ceph may produce a generic native error; no text guessing.
   */
  async status(options: ReadOptions = {}): Promise<CephStatus> {
    operationParameters(options, {});
    return parseCephStatus(
      await this.scope.raw.get(cephPath(this.scope, "status"), options),
      this.scope.node,
    );
  }
  /** Explicitly takes one native metric observation through status; no history, timers or derived rates. */
  async metrics(options: ReadOptions = {}): Promise<CephMetrics | undefined> {
    return (await this.status(options)).metrics;
  }
  /** Reads native PG counts/states from status, without inventing a complete PG administration endpoint. */
  async placementGroups(
    options: ReadOptions = {},
  ): Promise<CephPlacementGroups | undefined> {
    return (await this.status(options)).placementGroups;
  }
  /** Lists known release/installability evidence only. No packages are installed by this method. */
  async releases(options: ReadOptions = {}): Promise<CephRelease[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(cephPath(this.scope, "releases"), options),
      parseCephRelease,
    );
  }
  /** Explicitly creates native initial configuration/symlinks; requires preinstalled compatible Ceph and Sys.Modify.
   * Native existing-global behavior preserves FSID/auth/defaults and can ignore supplied options.
   * @returns Only acknowledgement, not initialized quorum, installed daemons or cluster health.
   */
  async initialize(
    config: CephInitialization = {},
    options: ReadOptions = {},
  ): Promise<void> {
    operationParameters(options, {});
    const parameters = operationParameters(
      config,
      {
        publicNetwork: "string",
        clusterNetwork: "string",
        size: "integer",
        minSize: "integer",
      },
      false,
    );
    if (config.publicNetwork !== undefined) {
      parseNetwork(config.publicNetwork);
      parameters.network = config.publicNetwork;
      delete parameters.publicNetwork;
    }
    if (config.clusterNetwork !== undefined) {
      parseNetwork(config.clusterNetwork);
      if (config.publicNetwork === undefined) {
        throwValidationError("parameters", "required");
      }
      parameters["cluster-network"] = config.clusterNetwork;
      delete parameters.clusterNetwork;
    }
    if (config.size !== undefined || config.minSize !== undefined) {
      if (
        config.size === undefined ||
        config.minSize === undefined ||
        config.size < 1 ||
        config.size > 7 ||
        config.minSize < 1 ||
        config.minSize > config.size
      ) {
        throwValidationError("parameters", "range");
      }
      parameters.min_size = config.minSize;
      delete parameters.minSize;
    }
    parameters.disable_cephx = false;
    await cephWrite(this.scope, "post", ["init"], parameters, options);
  }
  /** Reads native CRUSH map text; no speculative structured parser, mutation or CLI fallback is introduced. */
  async crush(options: ReadOptions = {}): Promise<string> {
    operationParameters(options, {});
    const value = await this.scope.raw.get(
      cephPath(this.scope, "crush"),
      options,
    );
    if (typeof value !== "string") {
      throw new ProxmoxResponseError();
    }
    return value;
  }
  /** Lists native CRUSH rule names; detailed CRUSH administration is not fabricated. */
  async rules(options: ReadOptions = {}): Promise<string[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(cephPath(this.scope, "rules"), options),
      (value) => textField(responseObject(value), "name"),
    );
  }
  /** Explicit native heuristic safety check. It is not a reservation or a substitute for operational review. */
  async safety(
    service: "osd" | "mon" | "mds",
    id: string | number,
    action: "stop" | "destroy",
    options: ReadOptions = {},
  ): Promise<CephSafety> {
    return readCephSafety(this.scope, service, id, action, options);
  }
}
