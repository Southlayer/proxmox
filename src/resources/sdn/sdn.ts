import { SDNRouting } from "./routing.js";
import { SDNFabrics } from "./fabrics.js";
import {
  responseArray,
  responseObject,
  validateNodeName,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { SDNZones } from "./zones.js";
import { SDNControllers } from "./controllers.js";
import { SDNVNets } from "./vnets.js";
import { SDNIPAMs } from "./ipam.js";
import { sdnPath, writeNetwork } from "./requests.js";
import type { NetworkScope, SDNRecord } from "./requests.js";
import { SDNLock, acquireSDNLock, sdnLockParameters } from "./locking.js";
import type { SDNApplyOptions } from "./locking.js";
import { verifySDNApply } from "./apply-evidence.js";
import type {
  SDNApplyEvidence,
  SDNApplyVerificationOptions,
} from "./apply-evidence.js";

/** Shared pending changes, not a transaction or atomic per-caller configuration snapshot. */
export interface SDNPending {
  /** Native zone differences and lifecycle states. */
  zones: readonly SDNRecord[];
  /** Native VNet differences. */
  vnets: readonly SDNRecord[];
  /** Native controller differences. */
  controllers: readonly SDNRecord[];
}
/** Lazy cluster SDN configuration resources; every apply and rollback is explicit. */
export class SDN {
  /** Native pending prefix-list policies. */
  get prefixLists(): SDNRouting {
    return new SDNRouting(this.scope.raw, "prefix-lists");
  }
  /** Native pending ordered route maps. */
  get routeMaps(): SDNRouting {
    return new SDNRouting(this.scope.raw, "route-maps");
  }

  /** Verified native Fabric configuration; never applies networking implicitly. */
  get fabrics(): SDNFabrics {
    return new SDNFabrics(this.scope.raw);
  }

  /** Explicitly observes parent attempts and current node state; never certifies unpublished worker outcomes. */
  verifyApply(
    reference: string | ProxmoxTask,
    options: SDNApplyVerificationOptions = {},
  ): Promise<SDNApplyEvidence> {
    return verifySDNApply(this.scope, reference, options);
  }
  /** Explicitly acquires the native persisted global SDN lock; no automatic expiry/ownership is fabricated. */
  acquireLock(
    options: ReadOptions & {
      /** Explicitly include existing pending changes. */ allowPending?: boolean;
    } = {},
  ): Promise<SDNLock> {
    return acquireSDNLock(this.scope, options);
  }
  /** Restores a known lock token without acquiring it or checking ownership. */
  fromLockToken(token: string): SDNLock {
    return new SDNLock(this.scope, token);
  }
  /** Explicit administrative recovery: releases a native lock without its token; never automatic. */
  async forceReleaseLock(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    await writeNetwork(
      this.scope,
      "delete",
      sdnPath("lock"),
      { force: true },
      options,
    );
  }
  private zonesResource?: SDNZones;
  private controllersResource?: SDNControllers;
  private vnetsResource?: SDNVNets;
  private ipamsResource?: SDNIPAMs;
  /** Cluster zone configuration, without implicit discovery. */
  get zones(): SDNZones {
    return (this.zonesResource ??= new SDNZones(this.scope));
  }
  /** Cluster BGP/EVPN controller configuration. */
  get controllers(): SDNControllers {
    return (this.controllersResource ??= new SDNControllers(this.scope));
  }
  /** Cluster VNets, never modeled as belonging to one compute node. */
  get vnets(): SDNVNets {
    return (this.vnetsResource ??= new SDNVNets(this.scope));
  }
  /** Native backend configuration and built-in allocation discovery. */
  get ipams(): SDNIPAMs {
    return (this.ipamsResource ??= new SDNIPAMs(this.scope));
  }
  /** Retains existing client access without timers, discovery or extra transport.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: NetworkScope) {}
  /**
   * Reads pending zone, VNet and controller views sequentially; subnet views remain VNet-scoped.
   * This is not atomic and does not include unrelated fabric/route-map families.
   */
  async pending(options: ReadOptions = {}): Promise<SDNPending> {
    operationParameters(options, {});
    const query = { ...options, pending: true };
    return {
      zones: await this.zones.list(query),
      vnets: await this.vnets.list(query),
      controllers: await this.controllers.list(query),
    };
  }
  /**
   * Explicitly applies shared cluster SDN configuration, possibly including others' pending changes.
   * @param options - Local cancellation only; caller must coordinate concurrent writers externally.
   * @returns Existing task handle. Native parent success does not certify every node's reload.
   * @throws {ProxmoxError} Unknown submitted outcomes require reconciliation, never automatic retry.
   */
  async apply(options: SDNApplyOptions = {}): Promise<ProxmoxTask> {
    const parameters = sdnLockParameters(options);
    return taskResponse(
      this.scope,
      await this.scope.raw.put(sdnPath(), {
        ...(options.signal === undefined ? {} : { signal: options.signal }),
        parameters,
      }),
    );
  }
  /** Explicitly discards shared pending configuration via the verified native rollback endpoint. */
  async revertPending(options: SDNApplyOptions = {}): Promise<void> {
    const parameters = sdnLockParameters(options);
    await writeNetwork(
      this.scope,
      "post",
      sdnPath("rollback"),
      parameters,
      options,
    );
  }
  /** Reads node SDN zone status on demand; no invented routing/BGP operational endpoint. */
  async status(
    node: string,
    options: ReadOptions = {},
  ): Promise<Readonly<Record<string, unknown>>[]> {
    operationParameters(options, {});
    validateNodeName(node);
    return responseArray(
      await this.scope.raw.get(["nodes", node, "sdn", "zones"], options),
      responseObject,
    );
  }
}
