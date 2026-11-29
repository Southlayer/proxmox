/** Stable failure categories; retained across subclass additions. */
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
  | "response"
  | "task-failed"
  | "task-unknown"
  | "guest-process-failed"
  | "guest-process-stale"
  | "unsupported";
/** Fixed input locations, never derived from sensitive values or remote text. */
export type ValidationField =
  | "request"
  | "endpoint"
  | "auth"
  | "path"
  | "parameters"
  | "signal"
  | "headers"
  | "timeoutMs"
  | "maxResponseBytes"
  | "concurrency"
  | "tls"
  | "ca"
  | "transport"
  | "snippetProvider"
  | "snippetStorage";
/** Safe local validation categories. */
export type ValidationReason =
  "required" | "type" | "format" | "range" | "sensitive-query";

/** Allowlisted upstream ticket-parameter identifiers, never arbitrary server keys. */
export type ApiValidationField =
  | "username"
  | "realm"
  | "password"
  | "otp"
  | "path"
  | "privs"
  | "new-format"
  | "tfa-challenge";

/** Base SDK failure. Native errors and remote bodies are deliberately omitted. */
export class ProxmoxError extends Error {
  /**
   * Creates an SDK error; caller-created messages must also be non-sensitive.
   * @param code - Stable machine-readable category.
   * @param message - Safe explanation.
   * @param status - HTTP status, if received.
   * @param outcomeUnknown - Submitted write may have executed; reconcile before retrying.
   */
  constructor(
    /** Stable machine-readable failure category. */
    public readonly code: ErrorCode,
    message: string,
    /** HTTP status, when received. */
    public readonly status?: number,
    /** Submitted write may have taken effect remotely. */
    public readonly outcomeUnknown = false,
  ) {
    super(message);
    this.name = new.target.name;
  }
}
/** Native capability is not exposed at the selected resource scope. */
export class ProxmoxUnsupportedError extends ProxmoxError {
  /** Creates a safe local capability failure without echoing caller values. */
  constructor() {
    super("unsupported", "Operation is not supported at this resource scope.");
  }
}
/** Local validation error containing only fixed location/reason identifiers. */
export class ProxmoxValidationError extends ProxmoxError {
  /**
   * Identifies invalid input without retaining its value.
   * @param field - Known location.
   * @param reason - Fixed diagnostic category.
   */
  constructor(
    /** Known input location. */
    public readonly field: ValidationField,
    /** Fixed diagnostic category. */
    public readonly reason: ValidationReason,
  ) {
    super("validation", "Invalid SDK configuration or request.");
  }
}
/** Authentication failed or an additional login step is required. */
export class ProxmoxAuthenticationError extends ProxmoxError {
  /** Creates a safe authentication failure. @param status - Optional HTTP status. */
  constructor(status?: number) {
    super(
      "authentication",
      "Authentication failed or requires additional credentials.",
      status,
    );
  }
}
/** Upstream explicitly denied access. */
export class ProxmoxPermissionError extends ProxmoxError {
  /** Creates a permission failure. @param status - Received HTTP status. */
  constructor(status = 403) {
    super("permission", "API permission denied.", status);
  }
}
/** Other HTTP failures; status alone does not establish resource semantics. */
export class ProxmoxApiError extends ProxmoxError {
  /** Fixed parameter names rejected upstream; values and remote messages are omitted. */
  public readonly validationFields: readonly ApiValidationField[];
  /**
   * Records an HTTP failure without remote text.
   * @param status - Received status.
   * @param outcomeUnknown - Submitted write may have executed.
   * @param validationFields - Already allowlisted upstream parameter identifiers.
   */
  constructor(
    status: number,
    outcomeUnknown = false,
    validationFields: readonly ApiValidationField[] = [],
  ) {
    super("api", "API request rejected.", status, outcomeUnknown);
    this.validationFields = Object.freeze([...validationFields]);
  }
}
/** Missing, malformed or oversized API representation. */
export class ProxmoxResponseError extends ProxmoxError {
  /** Creates a representation failure. @param outcomeUnknown - Submitted write cannot be reconciled. */
  constructor(outcomeUnknown = false) {
    super(
      "response",
      "Invalid or oversized API response.",
      undefined,
      outcomeUnknown,
    );
  }
}
/** TLS, socket or response-stream failure without native diagnostics. */
export class ProxmoxConnectionError extends ProxmoxError {
  /** Creates a connection failure. @param outcomeUnknown - Write may have reached the server. */
  constructor(outcomeUnknown = false) {
    super(
      "connection",
      "Connection or response interrupted.",
      undefined,
      outcomeUnknown,
    );
  }
}
/** Local deadline expired; remote work is not cancelled. */
export class ProxmoxTimeoutError extends ProxmoxError {
  /** Creates a deadline failure. @param outcomeUnknown - Write may still execute remotely. */
  constructor(outcomeUnknown = false) {
    super("timeout", "Request deadline exceeded.", undefined, outcomeUnknown);
  }
}
/** Caller cancelled local waiting; remote work is not cancelled. */
export class ProxmoxCancellationError extends ProxmoxError {
  /** Creates a cancellation failure. @param outcomeUnknown - Write may still execute remotely. */
  constructor(outcomeUnknown = false) {
    super("cancelled", "Request cancelled.", undefined, outcomeUnknown);
  }
}
/** Client or owned transport has closed. */
export class ProxmoxClosedError extends ProxmoxError {
  /** Creates a shutdown failure. @param outcomeUnknown - Submitted write was interrupted. */
  constructor(outcomeUnknown = false) {
    super("closed", "Client is closed.", undefined, outcomeUnknown);
  }
}
/** Request capacity is exhausted; nothing was submitted. */
export class ProxmoxCapacityError extends ProxmoxError {
  /** Creates an immediate admission failure. */
  constructor() {
    super("capacity", "Request capacity exceeded.");
  }
}
/**
 * Rejects input without retaining values.
 * @param field - Fixed input location.
 * @param reason - Fixed diagnostic category.
 * @throws {ProxmoxValidationError} Always.
 */
export function throwValidationError(
  field: ValidationField = "request",
  reason: ValidationReason = "format",
): never {
  throw new ProxmoxValidationError(field, reason);
}
