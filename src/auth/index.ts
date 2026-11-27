import { throwValidationError, ProxmoxError } from "../errors.js";
import type { Transport, RequestOptions } from "../core/transport.js";

/** API token credentials. */
export interface TokenCredentials {
  /** Fully qualified user@realm!token identifier. */
  id: string;
  /** Token secret, held only in memory. */
  secret: string;
}
/** Password-compatible realm credentials. */
export interface PasswordCredentials {
  /** Fully qualified username, including realm. */
  username: string;
  /** Password retained for on-demand authentication. */
  password: string;
}
/** Existing ticket; automatic renewal requires explicit username. */
export interface TicketCredentials {
  /** Signed PVE ticket. */
  ticket: string;
  /** Required for writes. */
  csrfToken?: string;
  /** Epoch milliseconds; unknown expiry is not guessed. */
  expiresAt?: number;
  /** Enables renewal with the current ticket. */
  renewAs?: string;
}
/** Explicit authentication configuration. */
export type Authentication =
  | { kind: "token"; credentials: TokenCredentials }
  | { kind: "password"; credentials: PasswordCredentials }
  | { kind: "ticket"; credentials: TicketCredentials };
/** Credential configuration constructors; no I/O. */
export const auth = {
  /** Configures API token authentication, without a ticket request. */
  token(credentials: TokenCredentials): Authentication {
    return { kind: "token", credentials: { ...credentials } };
  },
  /** Configures lazy login for any password-compatible realm. */
  password(credentials: PasswordCredentials): Authentication {
    return { kind: "password", credentials: { ...credentials } };
  },
  /** Uses a pre-existing session. */
  ticket(credentials: TicketCredentials): Authentication {
    return { kind: "ticket", credentials: { ...credentials } };
  },
};
/** Validates header values without echoing sensitive input. */
function validateHeaderValue(value: string): string {
  if (!value || /[^\x21-\x7e]/u.test(value)) {
    throwValidationError();
  }
  return value;
}

/** Validates login data without retaining MFA challenges as usable tickets. */
function parseSessionCredentials(result: unknown): TicketCredentials {
  if (
    !result ||
    typeof result !== "object" ||
    Reflect.get(result, "NeedTFA") ||
    typeof Reflect.get(result, "ticket") !== "string" ||
    typeof Reflect.get(result, "CSRFPreventionToken") !== "string" ||
    String(Reflect.get(result, "ticket")).includes("!tfa!")
  ) {
    throw new ProxmoxError(
      "authentication",
      "Login requires additional authentication or returned invalid credentials.",
    );
  }
  return {
    ticket: String(Reflect.get(result, "ticket")),
    csrfToken: String(Reflect.get(result, "CSRFPreventionToken")),
    expiresAt: Date.now() + 7200000,
  };
}
/** Lazy, single-flight session state scoped to one client. */
export class Session {
  private ticket: TicketCredentials | undefined;
  private pending: Promise<void> | undefined;
  /** Takes a credential snapshot; no network requests. */
  constructor(
    private config: Authentication | undefined,
    private transport: Transport,
  ) {
    if (config?.kind === "ticket") {
      this.ticket = { ...config.credentials };
    }
  }
  /** Releases retained credentials; JavaScript cannot guarantee memory erasure. */
  close(): void {
    this.config = undefined;
    this.ticket = undefined;
  }
  /** Gets credentials, renewing password sessions on demand with a 60-second skew. */
  async headers(options: RequestOptions): Promise<Record<string, string>> {
    const config = this.config;
    if (!config) {
      throw new ProxmoxError("closed", "Client is closed.");
    }
    if (config.kind === "token") {
      return {
        Authorization: `PVEAPIToken=${validateHeaderValue(config.credentials.id)}=${validateHeaderValue(config.credentials.secret)}`,
      };
    }
    await this.ensureSession();
    return this.createSessionHeaders(options.method);
  }
  /** Shares an on-demand login; no recurring refresh timer is installed. */
  private async ensureSession(): Promise<void> {
    if (
      this.ticket &&
      (this.ticket.expiresAt === undefined ||
        Date.now() < this.ticket.expiresAt - 60000)
    ) {
      return;
    }
    this.pending ??= this.login();
    try {
      await this.pending;
    } finally {
      this.pending = undefined;
    }
  }
  /** Applies cookie and write-only CSRF headers after a successful login. */
  private createSessionHeaders(
    method: RequestOptions["method"],
  ): Record<string, string> {
    if (!this.config) {
      throw new ProxmoxError("closed", "Client is closed.");
    }
    if (!this.ticket) {
      throw new ProxmoxError("authentication", "No usable session.");
    }
    const headers: Record<string, string> = {
      Cookie: `PVEAuthCookie=${validateHeaderValue(this.ticket.ticket)}`,
    };
    if (method !== "GET") {
      if (!this.ticket.csrfToken) {
        throw new ProxmoxError(
          "authentication",
          "A CSRF token is required for writes.",
        );
      }
      headers["CSRFPreventionToken"] = validateHeaderValue(
        this.ticket.csrfToken,
      );
    }
    return headers;
  }
  /** Creates/renews a ticket; MFA challenges are rejected without exposing signed data. */
  private async login(): Promise<void> {
    const config = this.config;
    let username = this.ticket?.renewAs;
    let password = this.ticket?.ticket;
    if (config?.kind === "password") {
      username = config.credentials.username;
      password = config.credentials.password;
    }
    if (!username || !password) {
      throw new ProxmoxError(
        "authentication",
        "Session expired; explicit login is required.",
      );
    }
    const result = await this.transport.request(
      {
        method: "POST",
        path: ["access", "ticket"],
        parameters: { username, password },
      },
      {},
    );
    const credentials = parseSessionCredentials(result);
    if (config?.kind === "ticket") {
      credentials.renewAs = username;
    }
    if (this.config) {
      this.ticket = credentials;
    }
  }
}
