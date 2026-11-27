import { ProxmoxTaskObserverOverflowError } from "./errors.js";
import type { TaskEvent } from "./monitor-types.js";

/** Maximum queued events per observer. */
const MAX_QUEUED_EVENTS = 128;
/** Maximum serialized UTF-8 content retained per observer. */
const MAX_QUEUED_BYTES = 1024 * 1024;

/** Bounded per-observer storage; overflow is explicit and releases buffered log text. */
export class TaskEventQueue {
  private readonly events: TaskEvent[] = [];
  private bytes = 0;
  private finished = false;
  private failure: unknown;
  private pending:
    | {
        /** Completes a pending read. */ resolve: (
          result: IteratorResult<TaskEvent>,
        ) => void;
        /** Rejects a pending read. */ reject: (error: unknown) => void;
      }
    | undefined;
  /**
   * Queues an event or completes a waiting read; never blocks the producer.
   * @param event - Immutable-by-contract task evidence.
   * @throws {ProxmoxTaskObserverOverflowError} Above 128 events or 1 MiB serialized content.
   */
  push(event: TaskEvent): void {
    if (this.finished) {
      return;
    }
    // Shared evidence must not be mutable through another observer's event.
    if (
      "data" in event &&
      typeof event.data === "object" &&
      event.data !== null
    ) {
      Object.freeze(event.data);
    }
    Object.freeze(event);
    if (this.pending) {
      const pending = this.pending;
      this.pending = undefined;
      pending.resolve({ done: false, value: event });
      return;
    }
    const size = Buffer.byteLength(JSON.stringify(event));
    if (
      this.events.length >= MAX_QUEUED_EVENTS ||
      this.bytes + size > MAX_QUEUED_BYTES
    ) {
      throw new ProxmoxTaskObserverOverflowError();
    }
    this.events.push(event);
    this.bytes += size;
  }
  /** Returns the next event without allowing an unbounded backlog of pending readers. */
  next(): Promise<IteratorResult<TaskEvent>> {
    if (this.failure !== undefined) {
      return Promise.reject(this.failure);
    }
    const event = this.events.shift();
    if (event) {
      this.bytes -= Buffer.byteLength(JSON.stringify(event));
      return Promise.resolve({ done: false, value: event });
    }
    if (this.finished) {
      return Promise.resolve({ done: true, value: undefined });
    }
    if (this.pending) {
      return Promise.reject(new ProxmoxTaskObserverOverflowError());
    }
    // The iterator wrapper issues at most one pending read.
    return new Promise((resolve, reject) => {
      this.pending = { resolve, reject };
    });
  }
  /** Finishes after queued events, or discards them immediately on error/local return. */
  end(error?: unknown, discard = false): void {
    this.finished = true;
    this.failure = error;
    if (discard || error !== undefined) {
      this.events.length = 0;
      this.bytes = 0;
    }
    const pending = this.pending;
    this.pending = undefined;
    if (pending) {
      if (error !== undefined) {
        pending.reject(error);
      } else {
        pending.resolve({ done: true, value: undefined });
      }
    }
  }
}
