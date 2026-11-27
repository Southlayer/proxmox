import { isRecord } from "../core/validation.js";
import type {
  TaskProgress,
  TaskProgressContext,
  TaskProgressParser,
} from "./monitor-types.js";

/**
 * Validates parser evidence and degrades invalid/throwing parsers to unknown.
 * @param context - Current status and one bounded page of log evidence.
 * @param parser - Optional pure operation-specific parser.
 * @returns Progress without claiming successful completion from an unreliable percentage.
 */
export function parseTaskProgress(
  context: TaskProgressContext,
  parser?: TaskProgressParser,
): TaskProgress {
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
    return unknown;
  }
  try {
    // Parser mutation cannot alter lifecycle evidence or another subscriber's log page.
    const evidence: TaskProgressContext = {
      reference: Object.freeze({ ...context.reference }),
      status: Object.freeze({ ...context.status }),
      logs: context.logs.map((line) => Object.freeze({ ...line })),
    };
    const result = parser(evidence);
    if (
      !isRecord(result) ||
      (result.percent !== null &&
        (typeof result.percent !== "number" ||
          !Number.isFinite(result.percent) ||
          result.percent < 0 ||
          result.percent > 100)) ||
      typeof result.source !== "string" ||
      !["api", "log", "estimated", "unknown"].includes(result.source) ||
      (result.phase !== undefined &&
        (typeof result.phase !== "string" || result.phase.length > 512)) ||
      (result.phasePercent !== undefined &&
        (typeof result.phasePercent !== "number" ||
          !Number.isFinite(result.phasePercent) ||
          result.phasePercent < 0 ||
          result.phasePercent > 100 ||
          typeof result.phase !== "string" ||
          result.source === "unknown"))
    ) {
      return unknown;
    }
    const source = result.source;
    if (source === "unknown" && result.percent !== null) {
      return unknown;
    }
    if (
      source !== "api" &&
      source !== "log" &&
      source !== "estimated" &&
      source !== "unknown"
    ) {
      return unknown;
    }
    return {
      status: context.status.state,
      percent: result.percent,
      source,
      phase: result.phase,
      ...(result.phasePercent !== undefined
        ? { phasePercent: result.phasePercent }
        : {}),
    };
  } catch {
    return unknown;
  }
}
