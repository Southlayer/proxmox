import { ProxmoxResponseError, throwValidationError } from "../errors.js";
import { requireRecord, isRecord } from "../core/validation.js";
import {
  responseObject,
  responseArray,
  textField,
  optionalText,
  optionalNumber,
} from "../shared/data.js";
import type {
  TaskStatus,
  TaskEntry,
  TaskLogPage,
  TaskLogOptions,
  TaskListOptions,
} from "./types.js";
import type { Parameters } from "../core/transport.js";
import { parseUPID } from "./upid.js";

/** Validates bounded integer pagination and timestamps without coercing JavaScript strings. */
export function taskInteger(
  value: unknown,
  minimum: number,
  maximum = Number.MAX_SAFE_INTEGER,
): number {
  if (
    typeof value !== "number" ||
    !Number.isSafeInteger(value) ||
    value < minimum ||
    value > maximum
  ) {
    throwValidationError("parameters", "range");
  }
  return value;
}
/** Parses metadata from upstream, translating malformed UPIDs to a response failure. */
function responseUpid(
  value: Record<string, unknown>,
): ReturnType<typeof parseUPID> {
  try {
    return parseUPID(textField(value, "upid"));
  } catch {
    throw new ProxmoxResponseError();
  }
}
/** Parses native status without equating stopped with success. */
export function parseTaskStatus(
  value: unknown,
  expectedUpid: string,
): TaskStatus {
  const data = responseObject(value);
  const info = responseUpid(data);
  if (info.upid !== expectedUpid || data.node !== info.node) {
    throw new ProxmoxResponseError();
  }
  const status = textField(data, "status");
  const exitstatus = optionalText(data, "exitstatus");
  const warnings =
    exitstatus !== undefined && /^WARNINGS: \d+$/.test(exitstatus);
  let state: TaskStatus["state"] = "unknown";
  if (status === "running") {
    state = "running";
  } else if (status === "stopped" && exitstatus) {
    if (exitstatus === "OK" || warnings) {
      state = "succeeded";
    } else if (
      exitstatus !== "unexpected status" &&
      !exitstatus.startsWith("unable to get last line from task log")
    ) {
      state = "failed";
    }
  }
  return { ...info, status, exitstatus, state, warnings };
}
/** Parses a task list entry; metadata is reconstructed only from the actual UPID. */
export function parseTaskEntry(value: unknown): TaskEntry {
  const data = responseObject(value);
  return {
    ...responseUpid(data),
    status: optionalText(data, "status"),
    endtime: optionalNumber(data, "endtime"),
  };
}
/** Validates a native log line and positive one-based line number. */
function parseLogLine(value: unknown): {
  /** Native line number. */ n: number;
  /** Sensitive native text. */ t: string;
} {
  const data = responseObject(value);
  const n = data.n;
  if (typeof n !== "number" || !Number.isSafeInteger(n) || n < 1) {
    throw new ProxmoxResponseError();
  }
  return { n, t: textField(data, "t") };
}
/** Parses bounded log data and envelope totals, preserving legacy injected transports that return data only. */
export function parseLogPage(
  value: unknown,
  offset: number,
  limit: number,
): TaskLogPage {
  let total: number | undefined;
  let data = value;
  if (isRecord(value) && Object.hasOwn(value, "data")) {
    data = value.data;
    if (value.total !== undefined) {
      if (
        typeof value.total !== "number" ||
        !Number.isSafeInteger(value.total) ||
        value.total < 0
      ) {
        throw new ProxmoxResponseError();
      }
      total = value.total;
    }
  }
  if (!Array.isArray(data) || data.length > limit) {
    throw new ProxmoxResponseError();
  }
  const lines = responseArray(data, parseLogLine);
  const first = lines[0];
  const placeholder =
    lines.length === 1 &&
    first?.n === 1 &&
    (first.t === "no content" || first.t.startsWith("unable to open file - "));
  if (placeholder) {
    return {
      lines: [],
      nextOffset: offset,
      total: 0,
      unavailable: first.t !== "no content",
    };
  }
  let nextOffset = offset;
  for (const line of lines) {
    nextOffset = Math.max(nextOffset, line.n);
  }
  return { lines, nextOffset, total, unavailable: false };
}
/** Builds bounded native log parameters; limit=0 would mean an unbounded download. */
export function logParameters(options: TaskLogOptions): {
  /** Zero-based offset. */ start: number;
  /** Bounded count. */ limit: number;
} {
  requireRecord(options, "request");
  return {
    start: taskInteger(options.offset === undefined ? 0 : options.offset, 0),
    limit: taskInteger(
      options.limit === undefined ? 50 : options.limit,
      1,
      1000,
    ),
  };
}
/** Maps explicit node history filters to verified native query parameter names. */
export function listParameters(options: TaskListOptions): Parameters {
  requireRecord(options, "request");
  const supported = [
    "signal",
    "offset",
    "limit",
    "vmid",
    "since",
    "until",
    "user",
    "type",
    "errors",
    "source",
    "statuses",
  ];
  if (Object.keys(options).some((key) => !supported.includes(key))) {
    throwValidationError("parameters", "format");
  }
  const parameters: Record<string, string | number | boolean> = {};
  if (options.offset !== undefined) {
    parameters.start = taskInteger(options.offset, 0);
  }
  if (options.limit !== undefined) {
    parameters.limit = taskInteger(options.limit, 0, 1000);
  }
  if (options.vmid !== undefined) {
    parameters.vmid = taskInteger(options.vmid, 100, 999_999_999);
  }
  for (const key of ["since", "until"] as const) {
    if (options[key] !== undefined) {
      parameters[key] = taskInteger(options[key], 0);
    }
  }
  for (const [key, native] of [
    ["user", "userfilter"],
    ["type", "typefilter"],
  ] as const) {
    const value = options[key];
    if (value !== undefined) {
      if (typeof value !== "string" || !value) {
        throwValidationError("parameters", "format");
      }
      parameters[native] = value;
    }
  }
  if (options.errors !== undefined) {
    if (typeof options.errors !== "boolean") {
      throwValidationError("parameters", "type");
    }
    parameters.errors = options.errors;
  }
  if (options.source !== undefined) {
    if (
      typeof options.source !== "string" ||
      !["archive", "active", "all"].includes(options.source)
    ) {
      throwValidationError("parameters", "format");
    }
    parameters.source = options.source;
  }
  if (options.statuses !== undefined) {
    if (
      !Array.isArray(options.statuses) ||
      !options.statuses.length ||
      options.statuses.some(
        (status) => !["ok", "warning", "error", "unknown"].includes(status),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    parameters.statusfilter = options.statuses.join(",");
  }
  return parameters;
}
