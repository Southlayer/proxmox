import { evaluatePlacement, validatePlacementRequest } from "./engine.js";
import { defaultPlacementPolicy } from "./policy.js";
import { throwValidationError } from "../../errors.js";
import type {
  CapacitySnapshot,
  PlacementRequest,
  PlacementPolicy,
  PlacementCandidate,
  PlacementReservation,
} from "./types.js";
/** Caller-defined batch identity plus ordinary hard requirements. */
export interface SimulationRequest extends PlacementRequest {
  /** Unique application request ID; never a native VMID reservation. */ id: string;
}
/** Greedy input-order proposal with explicit rejection evidence. */
export interface SimulationResult {
  /** Original application request. */ id: string;
  /** Selected best eligible candidate, absent when unplaceable. */ candidate?: PlacementCandidate;
  /** All considered candidates including rejections. */ candidates: PlacementCandidate[];
  /** Defensive outstanding reservations after this simulated request. */ reservations: PlacementReservation[];
}
/** Simulates greedily in input order against one snapshot; no global-optimality or actual reservation guarantee. */
export function simulatePlacement(
  snapshot: CapacitySnapshot,
  requests: readonly SimulationRequest[],
  policy: PlacementPolicy = defaultPlacementPolicy,
  select?: (request: SimulationRequest) => CapacitySnapshot,
): SimulationResult[] {
  if (!Array.isArray(requests) || requests.length > 10000) {
    throwValidationError("parameters", "range");
  }
  const ids = new Set<string>();
  for (const request of requests) {
    const { id, ...requirements } = request;
    if (typeof id !== "string" || !id.length || ids.has(id)) {
      throwValidationError("parameters", "format");
    }
    ids.add(id);
    validatePlacementRequest(requirements);
  }
  const simulated: PlacementReservation[] = [];
  const results: SimulationResult[] = [];
  for (const request of requests) {
    const { id, ...requirements } = request;
    const candidates = evaluatePlacement(
      select ? select(request) : snapshot,
      {
        ...requirements,
        includeRejected: true,
        reservations: [...(request.reservations ?? []), ...simulated],
      },
      policy,
    );
    const candidate = candidates.find((item) => item.eligible);
    if (candidate) {
      simulated.push({
        cluster: candidate.cluster,
        node: candidate.node,
        cores: request.cores,
        memory: request.memory,
        ...(candidate.storage
          ? {
              storageId: candidate.storage.id,
              ...(candidate.storage.sharedIdentity === undefined
                ? {}
                : { sharedStorageIdentity: candidate.storage.sharedIdentity }),
              storageBytes: candidate.requested.storageBytes,
            }
          : {}),
      });
    }
    results.push({
      id,
      ...(candidate ? { candidate } : {}),
      candidates,
      reservations: structuredClone(simulated),
    });
  }
  return results;
}
