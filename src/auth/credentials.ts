import { throwValidationError } from "../errors.js";
import { requireRecord } from "../core/validation.js";

/** API token credentials. Keep configuration objects out of logs. */
export interface TokenCredentials {
  /** Fully qualified user@realm!token identifier. */
  id: string;
  /** Token secret; retained in memory only. */
  secret: string;
}
/** Credentials for any password-compatible realm; browser SSO is not supported. */
export interface PasswordCredentials {
  /** Fully qualified user@realm identity. */
  username: string;
  /** Password, retained for on-demand authentication and renewal. */
  password: string;
}
/** Existing ticket session; renewal is disabled unless renewAs is supplied. */
export interface TicketCredentials {
  /** Signed PVE ticket; not a challenge ticket. */
  ticket: string;
  /** CSRF token required for writes. */
  csrfToken?: string;
  /** Epoch milliseconds; when absent, expiry remains unknown. */
  expiresAt?: number;
  /** Fully qualified identity explicitly enabling renewal with the current ticket. */
  renewAs?: string;
}
/** Authentication strategy; construction never performs network I/O. */
export type Authentication =
  | {
      /** Strategy discriminator. */ kind: "token";
      /** Sensitive token configuration. */ credentials: TokenCredentials;
    }
  | {
      /** Strategy discriminator. */ kind: "password";
      /** Sensitive password configuration. */ credentials: PasswordCredentials;
    }
  | {
      /** Strategy discriminator. */ kind: "ticket";
      /** Sensitive session configuration. */ credentials: TicketCredentials;
    };

/**
 * Validates a nonempty opaque string without logging its value.
 * @param value - Runtime credential field.
 * @throws {ProxmoxValidationError} For missing or invalid string values.
 */
function requireSecretString(value: unknown): asserts value is string {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    !value.isWellFormed()
  ) {
    throwValidationError("auth", "format");
  }
}
/**
 * Validates a cookie/header-safe credential, excluding cookie and header injection.
 * @param value - Runtime ticket, token component or CSRF value.
 * @throws {ProxmoxValidationError} For whitespace, non-ASCII or cookie delimiters.
 */
export function validateCredentialHeader(
  value: unknown,
): asserts value is string {
  requireSecretString(value);
  if (/[^\x21-\x7e]|[;,]/u.test(value)) {
    throwValidationError("auth", "format");
  }
}
/**
 * Validates a fully qualified username without restricting the realm to PAM or PVE.
 * @param value - Runtime identity.
 * @throws {ProxmoxValidationError} For malformed identity values.
 */
function validateUsername(value: unknown): asserts value is string {
  requireSecretString(value);
  if (
    !/^[^@!\s=;]+@[^@!\s=;]+$/u.test(value) ||
    /[\u0000-\u001f\u007f]/u.test(value) ||
    value.length > 64
  ) {
    throwValidationError("auth", "format");
  }
}
/** Credential configuration constructors; return independent snapshots with no I/O. */
export const auth = {
  /**
   * Configures API token authentication without requesting a ticket.
   * @param credentials - Fully qualified token ID and secret.
   * @returns Validated token configuration. The returned object contains secrets.
   * @throws {ProxmoxValidationError} For invalid runtime credentials.
   * @example auth.token({ id: 'sdk@pve!automation', secret: tokenSecret });
   */
  token(credentials: TokenCredentials): Authentication {
    requireRecord(credentials, "auth");
    validateCredentialHeader(credentials.id);
    validateCredentialHeader(credentials.secret);
    const components = credentials.id.split("!");
    if (
      components.length !== 2 ||
      !components[1] ||
      /[=]/u.test(credentials.id)
    ) {
      throwValidationError("auth", "format");
    }
    validateUsername(components[0]);
    return {
      kind: "token",
      credentials: { id: credentials.id, secret: credentials.secret },
    };
  },
  /**
   * Configures lazy password authentication for the specified realm.
   * @param credentials - Identity and password; no login happens here.
   * @returns Validated snapshot containing the password.
   * @throws {ProxmoxValidationError} For invalid runtime input.
   */
  password(credentials: PasswordCredentials): Authentication {
    requireRecord(credentials, "auth");
    validateUsername(credentials.username);
    requireSecretString(credentials.password);
    return {
      kind: "password",
      credentials: {
        username: credentials.username,
        password: credentials.password,
      },
    };
  },
  /**
   * Uses an existing ticket, optionally renewing it on demand.
   * @param credentials - Ticket, write CSRF token and optional expiry/renewal identity.
   * @returns Validated session snapshot containing sensitive credentials.
   * @throws {ProxmoxValidationError} For challenge tickets or malformed values.
   */
  ticket(credentials: TicketCredentials): Authentication {
    requireRecord(credentials, "auth");
    validateCredentialHeader(credentials.ticket);
    if (credentials.ticket.includes("!tfa!")) {
      throwValidationError("auth", "format");
    }
    const snapshot: TicketCredentials = { ticket: credentials.ticket };
    if (credentials.csrfToken !== undefined) {
      validateCredentialHeader(credentials.csrfToken);
      snapshot.csrfToken = credentials.csrfToken;
    }
    if (credentials.expiresAt !== undefined) {
      if (
        !Number.isSafeInteger(credentials.expiresAt) ||
        credentials.expiresAt < 0
      ) {
        throwValidationError("auth", "range");
      }
      snapshot.expiresAt = credentials.expiresAt;
    }
    if (credentials.renewAs !== undefined) {
      validateUsername(credentials.renewAs);
      snapshot.renewAs = credentials.renewAs;
    }
    return { kind: "ticket", credentials: snapshot };
  },
};
/**
 * Validates hand-authored JavaScript configurations as well as helper output.
 * @param configuration - Runtime discriminated authentication input.
 * @returns A fresh validated snapshot without unknown properties.
 * @throws {ProxmoxValidationError} For unknown strategies or invalid credentials.
 */
export function validateAuthentication(
  configuration: Authentication,
): Authentication {
  requireRecord(configuration, "auth");
  switch (configuration.kind) {
    case "token":
      return auth.token(configuration.credentials);
    case "password":
      return auth.password(configuration.credentials);
    case "ticket":
      return auth.ticket(configuration.credentials);
    default:
      return throwValidationError("auth", "format");
  }
}
