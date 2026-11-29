import { throwValidationError } from "../../errors.js";
import { storageBytes } from "../qemu/units.js";
import type { StorageSize } from "../qemu/units.js";
import type { PlacementPolicy } from "./types.js";
/** Conservative default policy; no memory or storage overcommit. */
export const defaultPlacementPolicy: Readonly<PlacementPolicy> = Object.freeze({
  cpuOvercommit: 1,
  memoryOvercommit: 1,
  reserveMemory: 0,
  reserveStorage: 0,
  minimumCpu: 0,
  minimumMemory: 0,
  minimumStorage: 0,
  allowThin: false,
  maxAgeMs: 30000,
});
/** Validates and copies caller policy, including node lists. */
export function placementPolicy(policy: PlacementPolicy): PlacementPolicy {
  for (const key of [
    "cpuOvercommit",
    "memoryOvercommit",
    "reserveMemory",
    "reserveStorage",
    "minimumCpu",
    "minimumMemory",
    "minimumStorage",
    "maxAgeMs",
  ] as const) {
    const value = policy[key];
    if (
      !Number.isFinite(value) ||
      value < 0 ||
      ((key === "cpuOvercommit" ||
        key === "memoryOvercommit" ||
        key === "maxAgeMs") &&
        value <= 0)
    ) {
      throwValidationError("parameters", "range");
    }
  }
  if (typeof policy.allowThin !== "boolean") {
    throwValidationError("parameters", "type");
  }
  for (const list of [policy.allowedNodes, policy.excludedNodes]) {
    if (
      list !== undefined &&
      (!Array.isArray(list) || list.some((id) => typeof id !== "string" || !id))
    ) {
      throwValidationError("parameters", "format");
    }
  }
  return structuredClone(policy);
}
/** Pure policy builder; build snapshots do not reserve or modify infrastructure. */
export class PlacementPolicyBuilder {
  private policy: PlacementPolicy;
  /** Copies a preset; defaults to conservative admission. */
  constructor(preset: PlacementPolicy = defaultPlacementPolicy) {
    this.policy = placementPolicy(preset);
  }
  /** Creates an independent builder from a policy snapshot. */
  static from(policy: PlacementPolicy): PlacementPolicyBuilder {
    return new PlacementPolicyBuilder(policy);
  }
  /** Selects explicit vCPU overcommit per logical CPU. */
  cpuOvercommit(ratio: number): this {
    return this.set({ cpuOvercommit: ratio });
  }
  /** Selects explicit configured memory overcommit. */
  memoryOvercommit(ratio: number): this {
    return this.set({ memoryOvercommit: ratio });
  }
  /** Reserves host RAM in MiB. */
  reserveMemory(mib: number): this {
    return this.set({ reserveMemory: mib });
  }
  /** Reserves backend capacity using explicit units. */
  reserveStorage(size: StorageSize): this {
    return this.set({ reserveStorage: storageBytes(size) });
  }
  /** Restricts eligible node names, intersecting request restrictions. */
  allowNodes(nodes: readonly string[]): this {
    return this.set({ allowedNodes: [...nodes] });
  }
  /** Adds policy exclusions that requests cannot override. */
  excludeNodes(nodes: readonly string[]): this {
    return this.set({ excludedNodes: [...nodes] });
  }
  /** Permits observed thin backends without inventing physical capacity. */
  allowThin(enabled = true): this {
    return this.set({ allowThin: enabled });
  }
  /** Sets remaining vCPU/MiB/byte floors after requested allocation. */
  minimumRemaining(cpu: number, memoryMiB: number, storage: StorageSize): this {
    return this.set({
      minimumCpu: cpu,
      minimumMemory: memoryMiB,
      minimumStorage: storageBytes(storage),
    });
  }
  /** Sets observation freshness limit in milliseconds. */
  maxAge(milliseconds: number): this {
    return this.set({ maxAgeMs: milliseconds });
  }
  /** Returns a defensive policy snapshot. */
  build(): PlacementPolicy {
    return placementPolicy(this.policy);
  }
  /** Validates an entire candidate patch before mutating builder state. */
  private set(patch: Partial<PlacementPolicy>): this {
    this.policy = placementPolicy({ ...this.policy, ...patch });
    return this;
  }
}
