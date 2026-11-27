/** Stable failure categories; writes may have an unknown remote outcome. */
export type ErrorCode =
  | "validation"
  | "authentication"
  | "permission"
  | "api"
  | "connection"
  | "timeout"
  | "cancelled"
  | "closed"
  | "capacity"
  | "response";

/** Safe SDK error. Remote bodies and native connection errors are never attached. */
export class ProxmoxError extends Error {
  /** Creates a redacted error with optional HTTP status and write ambiguity. */
  constructor(
    /** Machine-readable category. */
    public readonly code: ErrorCode,
    message: string,
    /** HTTP response status, when available. */
    public readonly status?: number,
    /** True when a submitted write may have taken effect. */
    public readonly outcomeUnknown = false,
  ) {
    super(message);
    this.name = "ProxmoxError";
  }
}

/** Rejects invalid local configuration without including its value. */
export function throwValidationError(): never {
  throw new ProxmoxError("validation", "Invalid SDK configuration or request.");
}
