import { requireRecord } from "../../core/validation.js";
import { throwValidationError } from "../../errors.js";
import { storageBytes } from "../qemu/units.js";
import { operationParameters } from "../qemu/requests.js";
import { defaultPlacementPolicy, placementPolicy } from "./policy.js";
import type {
  CapacitySnapshot,
  NodeCapacity,
  PlacementRequest,
  PlacementPolicy,
  PlacementCandidate,
  PlacementRejection,
  StorageCapacity,
} from "./types.js";

/** Validates request scalars and capacity units before observation collection. */
export function validatePlacementRequest(request: PlacementRequest): void {
  validateRequestShape(request);
  operationParameters(
    {
      cores: request.cores,
      memory: request.memory,
      strategy: request.strategy,
      includeRejected: request.includeRejected,
    },
    {
      cores: "integer",
      memory: "integer",
      strategy: ["least-utilized", "bin-packing", "spread", "weighted"],
      includeRejected: "boolean",
    },
    false,
  );
  if (
    !request.cores ||
    !request.memory ||
    !Number.isSafeInteger(request.memory * 1024 ** 2)
  ) {
    throwValidationError("parameters", "range");
  }
  storageBytes(request.storage);
  operationParameters(
    { guestType: request.guestType },
    { guestType: ["qemu", "lxc"] },
    false,
  );
  for (const list of [
    request.allowedNodes,
    request.excludedNodes,
    request.hardware,
  ]) {
    if (
      list !== undefined &&
      (!Array.isArray(list) || list.some((id) => typeof id !== "string" || !id))
    ) {
      throwValidationError("parameters", "format");
    }
  }
  for (const value of Object.values(request.weights ?? {})) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
      throwValidationError("parameters", "range");
    }
  }
  if (request.score !== undefined && typeof request.score !== "function") {
    throwValidationError("parameters", "type");
  }
  for (const reservation of request.reservations ?? []) {
    if (!reservation.cluster || !reservation.node) {
      throwValidationError("parameters", "required");
    }
    for (const value of [
      reservation.cores ?? 0,
      reservation.memory ?? 0,
      reservation.storageBytes ?? 0,
    ]) {
      if (!Number.isSafeInteger(value) || value < 0) {
        throwValidationError("parameters", "range");
      }
    }
  }
}
/** Evaluates a snapshot without network activity, persistence, reservation or provisioning side effects. */
export function evaluatePlacement(
  snapshot: CapacitySnapshot,
  request: PlacementRequest,
  suppliedPolicy: PlacementPolicy = defaultPlacementPolicy,
  now = Date.now(),
): PlacementCandidate[] {
  validatePlacementRequest(request);
  const policy = placementPolicy(suppliedPolicy);
  const nodes = structuredClone(snapshot.nodes);
  const identities = new Set<string>();
  const results: PlacementCandidate[] = [];
  for (const node of nodes) {
    const identity = JSON.stringify([node.cluster, node.node]);
    if (identities.has(identity)) {
      throwValidationError("parameters", "format");
    }
    identities.add(identity);
    const candidate = evaluateNode(node, request, policy, now);
    candidate.warnings.push(...(snapshot.warnings ?? []));
    rank(candidate, request);
    if (candidate.eligible || request.includeRejected) {
      results.push(candidate);
    }
  }
  return results.sort(compareCandidates);
}
/** Adds one stable reason while optionally identifying missing evidence. */
function reject(
  candidate: PlacementCandidate,
  reason: PlacementRejection,
  missing?: string,
): void {
  if (!candidate.rejections.includes(reason)) {
    candidate.rejections.push(reason);
  }
  if (missing !== undefined) {
    candidate.missing.push(missing);
  }
  candidate.eligible = false;
}
/** Reads finite nonnegative capacity; malformed/missing observations fail closed. */
function capacity(
  candidate: PlacementCandidate,
  value: number | undefined,
  name: string,
): number {
  if (value === undefined || !Number.isFinite(value) || value < 0) {
    reject(candidate, "missing-evidence", name);
    return 0;
  }
  return value;
}
/** Applies qualified reservations and hard admission independently from ranking. */
function evaluateNode(
  node: NodeCapacity,
  request: PlacementRequest,
  policy: PlacementPolicy,
  now: number,
): PlacementCandidate {
  const candidate: PlacementCandidate = {
    cluster: node.cluster,
    node: node.node,
    timestamp: node.timestamp,
    eligible: true,
    rejections: [],
    missing: [],
    warnings: [...(node.warnings ?? [])],
    observed: node,
    effective: { cpu: 0, memoryBytes: 0, storageBytes: 0 },
    requested: {
      cpu: request.cores,
      memoryBytes: request.memory * 1024 ** 2,
      storageBytes: storageBytes(request.storage),
    },
    score: 0,
    contributions: {},
  };
  if (
    !Number.isFinite(node.timestamp) ||
    node.timestamp > now ||
    now - node.timestamp > policy.maxAgeMs
  ) {
    reject(candidate, "stale-observation");
  }
  if (node.online !== true) {
    reject(candidate, "node-unavailable");
  }
  if (node.maintenance === undefined) {
    reject(candidate, "missing-evidence", "maintenance");
  }
  if (node.maintenance === true) {
    reject(candidate, "maintenance");
  }
  if (
    policy.excludedNodes?.includes(node.node) ||
    request.excludedNodes?.includes(node.node) ||
    (policy.allowedNodes && !policy.allowedNodes.includes(node.node)) ||
    (request.allowedNodes && !request.allowedNodes.includes(node.node))
  ) {
    reject(candidate, "node-excluded");
  }
  requiredEvidence(candidate, request);
  const reservations = (request.reservations ?? []).filter(
    (entry) => entry.cluster === node.cluster && entry.node === node.node,
  );
  const cpuReserved = reservations.reduce(
    (sum, entry) => sum + (entry.cores ?? 0),
    0,
  );
  const memoryReserved = reservations.reduce(
    (sum, entry) => sum + (entry.memory ?? 0) * 1024 ** 2,
    0,
  );
  candidate.effective.cpu =
    capacity(candidate, node.logicalCpus, "logicalCpus") *
      policy.cpuOvercommit -
    capacity(candidate, node.allocatedCpus, "allocatedCpus") -
    cpuReserved;
  const physical = capacity(candidate, node.memoryBytes, "memoryBytes");
  const allocated = capacity(
    candidate,
    node.allocatedMemoryBytes,
    "allocatedMemoryBytes",
  );
  const observed = capacity(
    candidate,
    node.hostMemoryUsedBytes,
    "hostMemoryUsedBytes",
  );
  candidate.effective.memoryBytes =
    Math.min(
      physical * policy.memoryOvercommit - allocated,
      physical * policy.memoryOvercommit - observed,
    ) -
    policy.reserveMemory * 1024 ** 2 -
    memoryReserved;
  if (candidate.effective.cpu - request.cores < policy.minimumCpu) {
    reject(candidate, "insufficient-cpu");
  }
  if (
    candidate.effective.memoryBytes - candidate.requested.memoryBytes <
    policy.minimumMemory * 1024 ** 2
  ) {
    reject(candidate, "insufficient-memory");
  }
  selectStorage(candidate, request, policy);
  return candidate;
}
/** Enforces application capability requirements; unavailable evidence never implies compatibility. */
function requiredEvidence(
  candidate: PlacementCandidate,
  request: PlacementRequest,
): void {
  const node = candidate.observed;
  for (const [required, evidence, name, reason] of [
    [request.network, node.networks, "networks", "network-unavailable"],
    [request.template, node.templates, "templates", "template-unavailable"],
    [request.cpuModel, node.cpuModels, "cpuModels", "incompatible-hardware"],
  ] as const) {
    if (required === undefined) {
      continue;
    }
    if (evidence === undefined) {
      reject(candidate, "missing-evidence", name);
    } else if (!evidence.includes(required)) {
      reject(candidate, reason);
    }
  }
  for (const id of request.hardware ?? []) {
    if (!node.hardware) {
      reject(candidate, "missing-evidence", "hardware");
      break;
    }
    if (!node.hardware.includes(id)) {
      reject(candidate, "incompatible-hardware");
    }
  }
  for (const [key, value] of Object.entries(request.labels ?? {})) {
    if (!node.labels || node.labels[key] !== value) {
      reject(candidate, "missing-evidence", `label:${key}`);
    }
  }
}
/** Chooses one compatible backend; shared reservations are subtracted once per backend per candidate. */
function selectStorage(
  candidate: PlacementCandidate,
  request: PlacementRequest,
  policy: PlacementPolicy,
): void {
  const options: {
    /** Observed backend. */ storage: StorageCapacity;
    /** Effective free bytes. */ free: number;
  }[] = [];
  for (const storage of candidate.observed.storage) {
    const content = request.guestType === "lxc" ? "rootdir" : "images";
    if (!storage.contents?.includes(content)) {
      continue;
    }
    if (
      (request.storageId && storage.id !== request.storageId) ||
      (request.storageBackend && storage.backend !== request.storageBackend) ||
      storage.available !== true
    ) {
      continue;
    }
    if (!policy.allowThin && storage.thin !== false) {
      continue;
    }
    if (
      storage.availableBytes === undefined ||
      !Number.isFinite(storage.availableBytes) ||
      storage.availableBytes < 0
    ) {
      continue;
    }
    const reservations = (request.reservations ?? []).filter(
      (entry) =>
        entry.cluster === candidate.cluster &&
        entry.storageId === storage.id &&
        (storage.shared === true || entry.node === candidate.node),
    );
    const free =
      storage.availableBytes -
      policy.reserveStorage -
      reservations.reduce((sum, entry) => sum + (entry.storageBytes ?? 0), 0);
    options.push({ storage, free });
  }
  options.sort(
    (left, right) =>
      right.free - left.free || compareText(left.storage.id, right.storage.id),
  );
  const selected = options[0];
  if (!selected) {
    reject(candidate, "storage-unavailable");
    candidate.missing.push(
      "compatible-storage-content-capacity-or-thin-policy",
    );
    return;
  }
  candidate.storage = selected.storage;
  candidate.effective.storageBytes = selected.free;
  if (
    selected.free - candidate.requested.storageBytes <
    policy.minimumStorage
  ) {
    reject(candidate, "insufficient-storage");
  }
}
/** Computes soft contributions only after hard constraints; custom scores never restore eligibility. */
function rank(candidate: PlacementCandidate, request: PlacementRequest): void {
  const node = candidate.observed;
  let cpu = 0;
  if (
    node.cpuUsage !== undefined &&
    Number.isFinite(node.cpuUsage) &&
    node.cpuUsage >= 0
  ) {
    cpu = 1 - node.cpuUsage;
  } else {
    candidate.warnings.push("cpu-utilization-unavailable");
  }
  const memory = candidate.effective.memoryBytes / (node.memoryBytes || 1);
  const storage =
    candidate.effective.storageBytes / (candidate.storage?.totalBytes || 1);
  const contributions = {
    cpu: cpu * (request.weights?.cpu ?? 1),
    memory: memory * (request.weights?.memory ?? 1),
    storage: storage * (request.weights?.storage ?? 1),
  };
  candidate.contributions = contributions;
  candidate.score =
    contributions.cpu + contributions.memory + contributions.storage;
  if (request.strategy === "bin-packing") {
    candidate.score = -candidate.score;
  }
  if (request.strategy === "spread") {
    candidate.score = -(node.guests ?? Infinity);
  }
  if (request.score) {
    candidate.score = request.score(structuredClone(candidate));
  }
  if (!Number.isFinite(candidate.score)) {
    candidate.warnings.push("score-unavailable");
    candidate.score = -Number.MAX_VALUE;
  }
}
/** Stable lexical ordering independent of operating-system locale. */
function compareText(left: string, right: string): number {
  if (left < right) {
    return -1;
  }
  if (left > right) {
    return 1;
  }
  return 0;
}
/** Ranks eligibility first, then descending score and cluster-qualified lexical identity. */
function compareCandidates(
  left: PlacementCandidate,
  right: PlacementCandidate,
): number {
  if (left.eligible !== right.eligible) {
    return left.eligible ? -1 : 1;
  }
  return (
    right.score - left.score ||
    compareText(left.cluster, right.cluster) ||
    compareText(left.node, right.node)
  );
}

/** Rejects malformed JavaScript planning input before asynchronous collection or cloning. */
function validateRequestShape(value: unknown): void {
  requireRecord(value, "parameters");
  const allowed = new Set([
    "cores",
    "guestType",
    "memory",
    "storage",
    "storageBackend",
    "storageId",
    "network",
    "template",
    "cpuModel",
    "hardware",
    "labels",
    "allowedNodes",
    "excludedNodes",
    "strategy",
    "includeRejected",
    "reservations",
    "weights",
    "score",
    "signal",
  ]);
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) {
      throwValidationError("parameters", "format");
    }
  }
  for (const key of [
    "storageBackend",
    "storageId",
    "network",
    "template",
    "cpuModel",
  ]) {
    if (
      value[key] !== undefined &&
      (typeof value[key] !== "string" || !value[key])
    ) {
      throwValidationError("parameters", "format");
    }
  }
  if (value.labels !== undefined) {
    requireRecord(value.labels, "parameters");
    if (
      Object.values(value.labels).some((label) => typeof label !== "string")
    ) {
      throwValidationError("parameters", "type");
    }
  }
  if (value.weights !== undefined) {
    requireRecord(value.weights, "parameters");
    if (
      Object.keys(value.weights).some(
        (key) => !["cpu", "memory", "storage"].includes(key),
      )
    ) {
      throwValidationError("parameters", "format");
    }
  }
  if (value.reservations !== undefined && !Array.isArray(value.reservations)) {
    throwValidationError("parameters", "type");
  }
}
