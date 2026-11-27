import { isRecord } from "../core/validation.js";
import type {
  TaskProgress,
  TaskTransferProgress,
  TaskProgressContext,
  TaskProgressParser,
} from "./monitor-types.js";

/** Internal distinction between absent evidence (retain) and invalid/explicitly unknown evidence (clear). */
export interface ProgressEvaluation {
  /** Validated current result, never raw parser output. */
  progress: TaskProgress;
  /** True only for an explicit null parser result during running observation. */
  retain: boolean;
}
/** Copies bounded transfer evidence, rejecting malformed extensions rather than retaining stale values. */
function transferEvidence(
  value: Record<string, unknown>,
): TaskTransferProgress | undefined {
  const result: TaskTransferProgress = {};
  for (const field of ["transferredBytes", "totalBytes", "guestId"] as const) {
    const number = value[field];
    if (number === undefined) {
      continue;
    }
    if (
      typeof number !== "number" ||
      !Number.isSafeInteger(number) ||
      number < 0
    ) {
      return undefined;
    }
    result[field] = number;
  }
  for (const field of [
    "nativeTransferred",
    "nativeTotal",
    "nativeReadRate",
    "nativeWriteRate",
  ] as const) {
    const text = value[field];
    if (text === undefined) {
      continue;
    }
    if (
      typeof text !== "string" ||
      text.length > 128 ||
      /[\x00-\x1f]/.test(text)
    ) {
      return undefined;
    }
    result[field] = text;
  }
  return result;
}
/** Validates scalar evidence without letting malformed parser output preserve stale percentages. */
function parsedEvidence(
  value: unknown,
  status: TaskProgress["status"],
): TaskProgress | undefined {
  if (!isRecord(value)) {
    return undefined;
  }
  const { percent, source, phase, phasePercent } = value;
  if (
    percent !== null &&
    (typeof percent !== "number" ||
      !Number.isFinite(percent) ||
      percent < 0 ||
      percent > 100)
  ) {
    return undefined;
  }
  if (
    source !== "api" &&
    source !== "log" &&
    source !== "estimated" &&
    source !== "unknown"
  ) {
    return undefined;
  }
  if (
    phase !== undefined &&
    (typeof phase !== "string" || phase.length > 512)
  ) {
    return undefined;
  }
  if (
    phasePercent !== undefined &&
    (typeof phasePercent !== "number" ||
      !Number.isFinite(phasePercent) ||
      phasePercent < 0 ||
      phasePercent > 100 ||
      typeof phase !== "string" ||
      source === "unknown")
  ) {
    return undefined;
  }
  if (source === "unknown" && percent !== null) {
    return undefined;
  }
  const transfer = transferEvidence(value);
  if (transfer === undefined) {
    return undefined;
  }
  return {
    ...transfer,
    status,
    percent,
    source,
    phase,
    ...(phasePercent !== undefined ? { phasePercent } : {}),
  };
}
/** Evaluates one bounded page, protecting shared evidence and distinguishing null from broken parsers. */
export function evaluateTaskProgress(
  context: TaskProgressContext,
  parser?: TaskProgressParser,
): ProgressEvaluation {
  const unknown: TaskProgress = {
    status: context.status.state,
    percent: null,
    source: "unknown",
  };
  if (
    !parser ||
    context.status.state === "failed" ||
    context.status.state === "unknown"
  ) {
    return { progress: unknown, retain: false };
  }
  try {
    // Application parsers cannot mutate another observer's lifecycle/log evidence.
    const evidence: TaskProgressContext = {
      reference: Object.freeze({ ...context.reference }),
      status: Object.freeze({ ...context.status }),
      logs: context.logs.map((line) => Object.freeze({ ...line })),
    };
    const result = parser(evidence);
    if (result === null) {
      return { progress: unknown, retain: context.status.state === "running" };
    }
    return {
      progress: parsedEvidence(result, context.status.state) ?? unknown,
      retain: false,
    };
  } catch {
    return { progress: unknown, retain: false };
  }
}
/**
 * Validates parser evidence and degrades invalid/throwing parsers to unknown.
 * @param context - Current status and one bounded page of log evidence.
 * @param parser - Optional pure operation-specific parser.
 * @returns Progress without claiming completion from unreliable percentages.
 */
export function parseTaskProgress(
  context: TaskProgressContext,
  parser?: TaskProgressParser,
): TaskProgress {
  return evaluateTaskProgress(context, parser).progress;
}
