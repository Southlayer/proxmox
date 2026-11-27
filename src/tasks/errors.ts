import { ProxmoxError } from "../errors.js";
import type { TaskReference } from "./types.js";

/** Remote task stopped with failure evidence; log/exit text is deliberately not attached. */
export class ProxmoxTaskFailureError extends ProxmoxError {
  /** Creates a safe task failure. @param reference - Credential-free operation identity. */
  constructor(
    /** Stable task identity; fetch status explicitly for potentially sensitive exit text. */
    public readonly reference: TaskReference,
  ) {
    super("task-failed", "Remote task failed.");
  }
}
/** Task stopped without reliable success/failure evidence. */
export class ProxmoxTaskUnknownError extends ProxmoxError {
  /** Creates an unknown task result. @param reference - Stable operation identity. */
  constructor(
    /** Credential-free task reference. */
    public readonly reference: TaskReference,
  ) {
    super("task-unknown", "Remote task outcome is unknown.");
  }
}
/** One observer fell behind its bounded queue; other observers continue. */
export class ProxmoxTaskObserverOverflowError extends ProxmoxError {
  /** Reports explicit local observation loss instead of silently dropping logs. */
  constructor() {
    super(
      "capacity",
      "Task observer buffer exceeded; resume logs explicitly from a saved offset.",
    );
  }
}
