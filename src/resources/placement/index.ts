/** Read-only capacity planning. @module @southlayer/proxmox/placement */

import { simulatePlacement } from "./simulation.js";
import type { SimulationRequest } from "./simulation.js";

import type {
  CapacityProvider,
  PlacementRequest,
  PlacementPolicy,
  PlacementCandidate,
} from "./types.js";
import { defaultPlacementPolicy, placementPolicy } from "./policy.js";
import { evaluatePlacement, validatePlacementRequest } from "./engine.js";
export { evaluatePlacement } from "./engine.js";
export { PlacementPolicyBuilder, defaultPlacementPolicy } from "./policy.js";
export { PveCapacityProvider } from "./provider.js";
export type {
  CapacityProvider,
  CapacityEvidenceRequest,
  CapacitySnapshot,
  NodeCapacity,
  StorageCapacity,
  PlacementReservation,
  PlacementPolicy,
  PlacementStrategy,
  PlacementRequest,
  PlacementCandidate,
  PlacementRejection,
} from "./types.js";
/** Combines a read-only observation provider and pure admission/ranking engine. */
export class Placement {
  private readonly policy: PlacementPolicy;
  /** Saves an inert provider; no observations are collected until find(). */
  constructor(
    private readonly provider: CapacityProvider,
    policy: PlacementPolicy = defaultPlacementPolicy,
  ) {
    this.policy = placementPolicy(policy);
  }
  /** Collects one read-only capacity snapshot and simulates sequential allocations without reserving resources. */
  async simulate(
    requests: readonly SimulationRequest[],
    policy: PlacementPolicy = this.policy,
  ) {
    // Validate all request identities/shapes before performing any network request.
    simulatePlacement({ nodes: [] }, requests, policy);
    const snapshot = await this.provider.snapshot(
      {},
      {
        templates: requests.flatMap((request) =>
          request.template ? [request.template] : [],
        ),
      },
    );
    return simulatePlacement(snapshot, requests, policy);
  }
  /** Collects a snapshot once and ranks eligible nodes; does not reserve or provision anything. */
  async find(
    request: PlacementRequest,
    policy: PlacementPolicy = this.policy,
  ): Promise<PlacementCandidate[]> {
    validatePlacementRequest(request);
    const { score, eligibility, signal, ...settings } = request;
    const snapshotRequest: PlacementRequest = {
      ...structuredClone(settings),
      ...(score ? { score } : {}),
      ...(eligibility ? { eligibility } : {}),
      ...(signal ? { signal } : {}),
    };
    const snapshotPolicy = placementPolicy(policy);
    const snapshot = await this.provider.snapshot(signal ? { signal } : {}, {
      ...(snapshotRequest.storageId === undefined
        ? {}
        : { storageId: snapshotRequest.storageId }),
      ...(snapshotRequest.template === undefined
        ? {}
        : { template: snapshotRequest.template }),
    });
    return evaluatePlacement(snapshot, snapshotRequest, snapshotPolicy);
  }
}

export { simulatePlacement } from "./simulation.js";
export type { SimulationRequest, SimulationResult } from "./simulation.js";

export type { PveCapacitySnapshot } from "./provider.js";
