/** Explicit bounded non-transactional operations. @module @southlayer/proxmox/bulk */
import { ProxmoxError, throwValidationError } from "../../errors.js";
/** Execution controls; callbacks must honor cancellation and never silently replay writes. */
export interface BulkOptions {
  /** Maximum concurrent callbacks; default 4, maximum 64. */ concurrency?: number;
  /** Stop scheduling after the first failure; active writes may still complete. */ failFast?: boolean;
  /** Cancel queued work and notify active callbacks. */ signal?: AbortSignal;
}
/** Stable input-index result. Errors contain no remote messages or credentials. */
export type BulkResult<T> = {
  /** Original input position. */ index: number;
} & (
  | {
      /** Completed callback. */ status: "fulfilled";
      /** Caller-requested value; may contain sensitive data. */ value: T;
    }
  | {
      /** Failed callback. */ status: "rejected";
      /** Safe error category. */ code: string;
      /** A submitted native write may already have executed. */ outcomeUnknown: boolean;
    }
  | {
      /** Not submitted; cancelled or fail-fast. */
      status: "skipped";
    }
);
/** Stateless finite execution with bounded workers and no rollback or retry. */
export class Bulk {
  /** Executes a defensive input array snapshot; caller retains resource handles. Task-returning callbacks do not imply task completion. */
  async execute<Input, Output>(
    items: readonly Input[],
    operation: (
      item: Input,
      options: {
        /** Local cancellation only. */
        signal?: AbortSignal;
      },
    ) => Promise<Output>,
    options: BulkOptions = {},
  ): Promise<BulkResult<Output>[]> {
    const concurrency = options.concurrency ?? 4;
    if (
      !Array.isArray(items) ||
      items.length > 100000 ||
      !Number.isSafeInteger(concurrency) ||
      concurrency < 1 ||
      concurrency > 64 ||
      (options.failFast !== undefined && typeof options.failFast !== "boolean")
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
    /** Claims one unique index at a time and never retries an operation. */
    const worker = async (): Promise<void> => {
      while (
        next < inputs.length &&
        !options.signal?.aborted &&
        !(failed && options.failFast)
      ) {
        const index = next++;
        // Index is bounded by the same immutable array length; undefined inputs are valid generic values.
        const item = inputs[index] as Input;
        try {
          results[index] = {
            index,
            status: "fulfilled",
            value: await operation(
              item,
              options.signal ? { signal: options.signal } : {},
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
              error instanceof ProxmoxError ? error.outcomeUnknown : true,
          };
        }
      }
    };
    await Promise.all(
      Array.from({ length: Math.min(concurrency, inputs.length) }, worker),
    );
    return results;
  }
}
