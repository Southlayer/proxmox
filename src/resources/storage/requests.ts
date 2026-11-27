import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import { throwValidationError } from "../../errors.js";
import { storageIdentifier } from "./validation.js";
/** Node-local storage dependencies, sharing the client transport and task registry. */
export interface StorageScope {
  /** Authenticated native access. */ raw: RawApi;
  /** Existing client task access. */ tasks: () => Tasks;
  /** Requesting Proxmox node. */ node: string;
  /** Storage identity. */ storage: string;
}
/** Builds decoded API segments; complete volume IDs are encoded exactly once downstream. */
export function storagePath(
  scope: StorageScope,
  ...suffix: string[]
): string[] {
  return ["nodes", scope.node, "storage", scope.storage, ...suffix];
}
/** Validates safe qualified volume references without assuming a backend's filename grammar.
 * PBS snapshot IDs may contain slashes and colons. Traversal, controls and URL syntax are rejected.
 * @param value - Fully qualified storage:volume reference.
 * @param storage - Optional required storage owner; cross-storage handles are rejected.
 */
export function volumeIdentifier(value: unknown, storage?: string): string {
  if (
    typeof value !== "string" ||
    value.length > 4096 ||
    /[\x00-\x1f\x7f\\?#%]/.test(value)
  ) {
    throwValidationError("parameters", "format");
  }
  const separator = value.indexOf(":");
  const owner = storageIdentifier(value.slice(0, separator));
  const volume = value.slice(separator + 1);
  if (
    separator < 1 ||
    !volume ||
    volume.startsWith("/") ||
    volume
      .split("/")
      .some((segment) => !segment || segment === "." || segment === "..") ||
    (storage !== undefined && storage !== owner)
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
/** Rejects missing fields and unsafe filename paths without echoing user-controlled data. */
export function allocationFilename(value: unknown): string {
  if (
    typeof value !== "string" ||
    !/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,254}$/.test(value) ||
    value.includes("..")
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
