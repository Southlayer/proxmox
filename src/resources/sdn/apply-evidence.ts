import { ProxmoxTask } from "../../tasks/task.js";
import type { TaskStatus } from "../../tasks/types.js";
import { ProxmoxError, throwValidationError } from "../../errors.js";
import type { ErrorCode } from "../../errors.js";
import {
  responseArray,
  responseObject,
  textField,
  validateNodeName,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { requireRecord, validateSignal } from "../../core/validation.js";
import { networkInteger } from "../../shared/network.js";
import { sdnIdentifier } from "./requests.js";
import type { NetworkScope } from "./requests.js";

/** Explicit one-shot observations; never starts a hidden watcher or polls task history. */
export interface SDNApplyVerificationOptions extends ReadOptions {
  /** Nodes to observe, at most 128; omitted uses verified reload-attempt log lines. */
  nodes?: readonly string[];
  /** Expected zones; missing observations remain unknown, never success. */
  zones?: readonly string[];
  /** Native parent log page limit, 1–1000, default 1000; truncation is reported. */
  logLimit?: number;
}
/** Current native zone state, not a worker result or exact apply-generation certificate. */
export interface SDNZoneObservation {
  /** Native zone ID. */
  zone: string;
  /** Native available/pending/error or future value. */
  status: string;
  /** Complete explicit native observation. */
  raw: Readonly<Record<string, unknown>>;
}
/** One requesting node's current observation, independently of parent task success. */
export interface SDNNodeApplyEvidence {
  /** Node queried explicitly or seen in the parent's native attempt log. */
  node: string;
  /** Whether the verified parent log records a reload attempt, not confirmed worker creation. */
  attempted: boolean;
  /** Current observed state; unavailable means observation failed, not proof the node is down. */
  state: "available" | "pending" | "error" | "unknown" | "unavailable";
  /** Native current zone observations. */
  zones: readonly SDNZoneObservation[];
  /** Safe observation failure category only. */
  errorCode?: ErrorCode | undefined;
  /** Native parent does not publish child UPIDs/results; these are never inferred from history. */
  workerResult: "unknown";
}
/** Parent and current node evidence, deliberately not a cluster deployment success assertion. */
export interface SDNApplyEvidence {
  /** Native parent status; its success alone says nothing about child reload outcomes. */
  parent?: TaskStatus | undefined;
  /** Parent status/log failure, without remote text. */
  parentErrorCode?: ErrorCode | undefined;
  /** Nodes with exact native reload-attempt log evidence. */
  attemptedNodes: readonly string[];
  /** True only for complete bounded terminal parent logs. */
  attemptsComplete: boolean;
  /** Current, non-atomic per-node observations. */
  nodes: readonly SDNNodeApplyEvidence[];
  /** Mix of currently available and non-available node observations; not historical worker correlation. */
  partial: boolean;
}
/** Converts observation failures to safe evidence while preserving cancellation/shutdown. */
function evidenceError(error: unknown): ErrorCode {
  if (error instanceof ProxmoxError) {
    if (error.code === "cancelled" || error.code === "closed") {
      throw error;
    }
    return error.code;
  }
  return "response";
}
/** Validates explicit node/zone expectations before any request. */
function validateVerificationOptions(
  options: SDNApplyVerificationOptions,
): void {
  requireRecord(options, "parameters");
  validateSignal(options.signal);
  for (const key of Object.keys(options)) {
    if (!["nodes", "zones", "logLimit", "signal"].includes(key)) {
      throwValidationError("parameters", "format");
    }
  }
  for (const [key, validate] of [
    ["nodes", validateNodeName],
    ["zones", sdnIdentifier],
  ] as const) {
    const values = options[key];
    if (values !== undefined) {
      if (
        !Array.isArray(values) ||
        values.length === 0 ||
        values.length > 1024
      ) {
        throwValidationError("parameters", "range");
      }
      for (const value of values) {
        validate(value);
      }
    }
  }
  networkInteger(options.logLimit ?? 1000, 1, 1000);
}
/** Parses one native zone status without converting missing fields to available. */
function zoneObservation(value: unknown): SDNZoneObservation {
  const data = responseObject(value);
  return {
    zone: textField(data, "zone"),
    status: textField(data, "status"),
    raw: { ...data },
  };
}
/** Determines current expected-zone state without claiming exact apply-generation identity. */
function nodeState(
  zones: readonly SDNZoneObservation[],
  expected: readonly string[] | undefined,
): SDNNodeApplyEvidence["state"] {
  if (zones.some((zone) => zone.status === "error")) {
    return "error";
  }
  if (zones.some((zone) => zone.status === "pending")) {
    return "pending";
  }
  if (
    zones.length === 0 ||
    (expected !== undefined &&
      expected.some((id) => !zones.some((zone) => zone.zone === id)))
  ) {
    return "unknown";
  }
  if (zones.every((zone) => zone.status === "available")) {
    return "available";
  }
  return "unknown";
}
/** Reads one node's native current status; never correlates arbitrary node task history. */
async function observeNode(
  scope: NetworkScope,
  node: string,
  attempted: boolean,
  options: SDNApplyVerificationOptions,
): Promise<SDNNodeApplyEvidence> {
  try {
    const data = await scope.raw.get(
      ["nodes", node, "sdn", "zones"],
      options.signal === undefined ? {} : { signal: options.signal },
    );
    const zones = responseArray(data, zoneObservation).filter(
      (zone) =>
        options.zones === undefined || options.zones.includes(zone.zone),
    );
    return {
      node,
      attempted,
      state: nodeState(zones, options.zones),
      zones,
      workerResult: "unknown",
    };
  } catch (error) {
    return {
      node,
      attempted,
      state: "unavailable",
      zones: [],
      errorCode: evidenceError(error),
      workerResult: "unknown",
    };
  }
}
/**
 * Explicitly reads parent attempt evidence and current nodes once, sequentially and bounded.
 * The pinned parent discards child UPIDs, so no individual worker outcome is fabricated.
 */
export async function verifySDNApply(
  scope: NetworkScope,
  reference: string | ProxmoxTask,
  options: SDNApplyVerificationOptions,
): Promise<SDNApplyEvidence> {
  validateVerificationOptions(options);
  options = {
    ...options,
    ...(options.nodes === undefined ? {} : { nodes: [...options.nodes] }),
    ...(options.zones === undefined ? {} : { zones: [...options.zones] }),
  };
  if (typeof reference !== "string" && !(reference instanceof ProxmoxTask)) {
    throwValidationError("parameters", "type");
  }
  const task = scope
    .tasks()
    .fromUPID(typeof reference === "string" ? reference : reference.upid);
  if (task.info.type !== "reloadnetworkall") {
    throwValidationError("parameters", "format");
  }
  const read = options.signal === undefined ? {} : { signal: options.signal };
  let parent: TaskStatus | undefined;
  let parentErrorCode: ErrorCode | undefined;
  let attemptsComplete = false;
  const attempted = new Set<string>();
  try {
    parent = await task.status(read);
    const page = await task.logs({ ...read, limit: options.logLimit ?? 1000 });
    for (const line of page.lines) {
      const match = /^([a-z0-9-]+): reloading network config$/i.exec(line.t);
      if (match?.[1] !== undefined) {
        validateNodeName(match[1]);
        attempted.add(match[1]);
      }
    }
    attemptsComplete =
      parent.status === "stopped" &&
      !page.unavailable &&
      page.total !== undefined &&
      page.nextOffset >= page.total;
  } catch (error) {
    parentErrorCode = evidenceError(error);
  }
  const nodes: SDNNodeApplyEvidence[] = [];
  const selected = new Set(options.nodes ?? attempted);
  networkInteger(selected.size, 0, 128);
  for (const node of selected) {
    nodes.push(await observeNode(scope, node, attempted.has(node), options));
  }
  return {
    parent,
    parentErrorCode,
    attemptedNodes: [...attempted],
    attemptsComplete,
    nodes,
    partial:
      nodes.some((node) => node.state === "available") &&
      nodes.some((node) => node.state !== "available"),
  };
}
