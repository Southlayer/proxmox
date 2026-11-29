/** Explicit bounded non-transactional operations. @module @southlayer/proxmox/bulk */
import { ProxmoxError, throwValidationError } from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import { validateSignal } from "../../core/validation.js";
import { waitForOperation } from "../../core/cancellation.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { TaskReference } from "../../tasks/types.js";
import type { TaskWaitOptions } from "../../tasks/monitor-types.js";
/** Explicit execution controls; no remote operation is silently replayed. */
export interface BulkOptions {
  /** Active callback limit, default min(4, client limit), maximum 64. */ concurrency?: number;
  /** Stop scheduling after first observed failure; active writes may finish. */ failFast?: boolean;
  /** Local cancellation, never remote cancellation. */ signal?: AbortSignal;
  /** Whole batch deadline milliseconds, including queued work. */ timeoutMs?: number;
  /** Explicit read-only callbacks may use precise local cancellation outcome; default write is conservative. */ mode?:
    "read" | "write";
}
/** Stable input-index result; errors never contain remote messages or credentials. */
export type BulkResult<T> = {
  /** Original input position. */ index: number;
} & (
  | {
      /** Callback completed; task submission alone does not prove remote completion. */ status: "fulfilled";
      /** Explicit caller result, potentially sensitive. */ value: T;
    }
  | {
      /** Callback failed. */ status: "rejected";
      /** Stable safe category. */ code: string;
      /** Submitted remote work may already have executed. */ outcomeUnknown: boolean;
      /** Safe native task identity when task monitoring failed. */ task?: TaskReference;
    }
  | {
      /** Operation was never submitted. */ status: "skipped";
      /** Explicit local scheduling reason. */ reason?:
        "cancelled" | "closed" | "timeout" | "fail-fast";
    }
);
/** Internal error preserves a task reference without native exit text. @internal */
class BulkTaskError extends ProxmoxError {
  /** Captures only safe native failure metadata and identity. */
  constructor(
    error: unknown,
    /** Credential-free operation identity. */ readonly reference: TaskReference,
  ) {
    super(
      error instanceof ProxmoxError ? error.code : "task-unknown",
      "Bulk task observation failed.",
      undefined,
      !(error instanceof ProxmoxError) ||
        error.outcomeUnknown ||
        [
          "cancelled",
          "timeout",
          "closed",
          "connection",
          "task-unknown",
        ].includes(error.code),
    );
  }
}
/** Stateless finite execution; client-owned instances inherit client shutdown and dispatch limits. */
export class Bulk {
  /** Captures optional client-local lifecycle and dispatch capacity without I/O. */
  constructor(
    private readonly lifetime?: AbortSignal,
    private readonly maximumConcurrency = 64,
  ) {
    validateSignal(lifetime);
    if (
      !Number.isSafeInteger(maximumConcurrency) ||
      maximumConcurrency < 1 ||
      maximumConcurrency > 64
    ) {
      throwValidationError("concurrency", "range");
    }
  }
  /** Executes a defensive input snapshot with bounded worker count, ordered outcomes and no retry or rollback. */
  async execute<Input, Output>(
    items: readonly Input[],
    operation: (
      item: Input,
      options: {
        /** Composed local signal. */
        signal?: AbortSignal;
      },
      index: number,
    ) => Promise<Output>,
    options: BulkOptions = {},
  ): Promise<BulkResult<Output>[]> {
    validateSignal(options.signal);
    const concurrency =
      options.concurrency ?? Math.min(4, this.maximumConcurrency);
    if (
      !Array.isArray(items) ||
      items.length > 100000 ||
      typeof operation !== "function" ||
      !Number.isSafeInteger(concurrency) ||
      concurrency < 1 ||
      concurrency > this.maximumConcurrency ||
      (options.failFast !== undefined &&
        typeof options.failFast !== "boolean") ||
      (options.mode !== undefined &&
        options.mode !== "read" &&
        options.mode !== "write") ||
      (options.timeoutMs !== undefined &&
        (!Number.isSafeInteger(options.timeoutMs) ||
          options.timeoutMs < 1 ||
          options.timeoutMs > 2147483647))
    ) {
      throwValidationError("parameters", "range");
    }
    const inputs = [...items];
    const results: BulkResult<Output>[] = inputs.map((_, index) => ({
      index,
      status: "skipped",
    }));
    let next = 0;
    let failed = false;
    const deadline = new AbortController();
    const timer =
      options.timeoutMs === undefined
        ? undefined
        : setTimeout(() => deadline.abort(), options.timeoutMs);
    const lifecycle = this.lifetime ?? new AbortController().signal;
    const signals = [lifecycle, deadline.signal];
    if (options.signal) {
      signals.push(options.signal);
    }
    const signal = AbortSignal.any(signals);
    /** Claims each input once; local waiting is cancellable even for a callback that ignores its signal. */
    const worker = async (): Promise<void> => {
      while (
        next < inputs.length &&
        !signal.aborted &&
        !(failed && options.failFast)
      ) {
        const index = next++;
        // The index is claimed inside immutable input bounds; undefined generic inputs are legal.
        const item = inputs[index] as Input;
        try {
          results[index] = {
            index,
            status: "fulfilled",
            value: await waitForOperation(
              operation(item, { signal }, index),
              signal,
              lifecycle,
              options.mode !== "read",
            ),
          };
        } catch (error) {
          failed = true;
          results[index] = {
            index,
            status: "rejected",
            code:
              error instanceof ProxmoxError ? error.code : "operation-failed",
            outcomeUnknown:
              error instanceof ProxmoxError
                ? error.outcomeUnknown
                : options.mode !== "read",
            ...(error instanceof BulkTaskError
              ? { task: structuredClone(error.reference) }
              : {}),
          };
        }
      }
    };
    try {
      await Promise.all(
        Array.from({ length: Math.min(concurrency, inputs.length) }, worker),
      );
    } finally {
      if (timer !== undefined) {
        clearTimeout(timer);
      }
    }
    for (const result of results) {
      if (result.status === "skipped") {
        if (lifecycle.aborted) {
          result.reason = "closed";
        } else if (deadline.signal.aborted) {
          result.reason = "timeout";
        } else if (options.signal?.aborted) {
          result.reason = "cancelled";
        } else if (failed && options.failFast) {
          result.reason = "fail-fast";
        }
      }
    }
    return results;
  }
  /** Submits and monitors native tasks with existing shared task polling; failures retain references and obey fail-fast. */
  executeTasks<Input>(
    items: readonly Input[],
    submit: (
      item: Input,
      options: {
        /** Composed local signal. */
        signal?: AbortSignal;
      },
      index: number,
    ) => Promise<ProxmoxTask | null>,
    options: BulkOptions & {
      /** Explicit existing task-monitor controls and progress callback, never SDK-owned polling at idle. */ task?: Omit<
        TaskWaitOptions,
        "signal" | "onLog"
      >;
    } = {},
  ): Promise<BulkResult<TaskReference | null>[]> {
    const { task: monitoring, ...bulk } = options;
    validateMonitoring(monitoring ?? {});
    return this.execute(
      items,
      async (item, read, index) => {
        const task = await submit(item, read, index);
        if (!task) {
          return null;
        }
        const reference = task.toJSON();
        try {
          await task.wait({ ...monitoring, ...read });
          return reference;
        } catch (error) {
          throw new BulkTaskError(error, reference);
        }
      },
      bulk,
    );
  }
}

/** Rejects invalid task observer settings before submitting any remote bulk write. */
function validateMonitoring(
  options: Omit<TaskWaitOptions, "signal" | "onLog">,
): void {
  const { parser, onProgress, ...scalars } = options;
  operationParameters(
    scalars,
    {
      monitoring: ["status", "progress", "full"],
      interval: "integer",
      intervalMs: "integer",
      timeout: "integer",
      timeoutMs: "integer",
    },
    false,
  );
  for (const value of [
    options.interval,
    options.intervalMs,
    options.timeout,
    options.timeoutMs,
  ]) {
    if (
      value !== undefined &&
      (!Number.isSafeInteger(value) || value < 1 || value > 2147483647)
    ) {
      throwValidationError("parameters", "range");
    }
  }
  if (
    (parser !== undefined && typeof parser !== "function") ||
    (onProgress !== undefined && typeof onProgress !== "function") ||
    (options.interval !== undefined &&
      options.intervalMs !== undefined &&
      options.interval !== options.intervalMs) ||
    (options.timeout !== undefined &&
      options.timeoutMs !== undefined &&
      options.timeout !== options.timeoutMs)
  ) {
    throwValidationError("parameters", "format");
  }
}
