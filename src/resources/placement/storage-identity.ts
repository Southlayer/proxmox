import type {
  NodeCapacity,
  StorageCapacity,
  PlacementReservation,
} from "./types.js";
import { throwValidationError } from "../../errors.js";
/** Validates an application-owned allocation namespace without deriving physical identity from native names. */
export function validateSharedStorageIdentity(
  value: unknown,
): asserts value is string {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    value.length > 1024 ||
    /[\u0000-\u001f\u007f]/.test(value)
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Returns only an explicitly supplied shared allocation identity; native storage IDs never imply cross-cluster identity. */
export function sharedIdentity(storage: StorageCapacity): string | undefined {
  if (storage.sharedIdentity === undefined) {
    return undefined;
  }
  validateSharedStorageIdentity(storage.sharedIdentity);
  if (storage.shared !== true) {
    throwValidationError("parameters", "format");
  }
  return storage.sharedIdentity;
}
/** Produces disjoint global-application and native cluster-qualified storage keys. */
export function storageCapacityIdentity(
  node: NodeCapacity,
  storage: StorageCapacity,
): string {
  const identity = sharedIdentity(storage);
  if (identity !== undefined) {
    return JSON.stringify(["application-shared", identity]);
  }
  return JSON.stringify([
    "native",
    node.cluster,
    storage.shared ? null : node.node,
    storage.id,
  ]);
}
/** Applies storage-only global reservations without sharing node CPU or RAM reservations across clusters. */
export function reservationUsesStorage(
  node: Pick<NodeCapacity, "cluster" | "node">,
  storage: StorageCapacity,
  reservation: PlacementReservation,
): boolean {
  const identity = sharedIdentity(storage);
  if (
    identity !== undefined &&
    reservation.sharedStorageIdentity === identity
  ) {
    return true;
  }
  return (
    reservation.cluster === node.cluster &&
    reservation.storageId === storage.id &&
    (storage.shared === true || reservation.node === node.node)
  );
}
