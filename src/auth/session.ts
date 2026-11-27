import { ProxmoxAuthenticationError, ProxmoxClosedError } from "../errors.js";
import {
  validateCredentialHeader,
  validateAuthentication,
} from "./credentials.js";
import type { Authentication, TicketCredentials } from "./credentials.js";
import type { Transport, RequestOptions, Method } from "../core/transport.js";
import { isRecord } from "../core/validation.js";
import { waitForOperation } from "../core/cancellation.js";

/** Nominal upstream ticket lifetime; no background refresh timer is installed. */
const TICKET_LIFETIME_MS = 2 * 60 * 60 * 1000;
/** Refresh before expiry to allow clock skew and in-flight requests. */
const REFRESH_SKEW_MS = 60 * 1000;

/**
 * Validates login output without retaining MFA challenges or unsafe headers.
 * @param result - Untrusted upstream ticket data.
 * @returns Validated usable session with locally tracked nominal expiry.
 * @throws {ProxmoxAuthenticationError} For malformed or MFA challenge responses.
 */
function parseSessionCredentials(result: unknown): TicketCredentials {
  if (
    !isRecord(result) ||
    result.NeedTFA ||
    typeof result.ticket !== "string" ||
    typeof result.CSRFPreventionToken !== "string" ||
    result.ticket.includes("!tfa!")
  ) {
    throw new ProxmoxAuthenticationError();
  }
  try {
    validateCredentialHeader(result.ticket);
    validateCredentialHeader(result.CSRFPreventionToken);
  } catch {
    throw new ProxmoxAuthenticationError();
  }
  return {
    ticket: result.ticket,
    csrfToken: result.CSRFPreventionToken,
    expiresAt: Date.now() + TICKET_LIFETIME_MS,
  };
}
/** Lazy session state. Private credential fields do not appear in normal object inspection. */
export class Session {
  #configuration: Authentication | undefined;
  #ticket: TicketCredentials | undefined;
  #pending: Promise<void> | undefined;
  private readonly stop = new AbortController();

  /**
   * Validates and snapshots credentials without network activity.
   * @param configuration - Sensitive authentication strategy.
   * @param transport - Shared cluster transport; owned by the client or its caller.
   */
  constructor(
    configuration: Authentication,
    private readonly transport: Transport,
  ) {
    this.#configuration = validateAuthentication(configuration);
    if (this.#configuration.kind === "ticket") {
      this.#ticket = { ...this.#configuration.credentials };
    }
  }
  /** Cancels waiters and drops credential references; cannot guarantee memory erasure. */
  close(): void {
    this.stop.abort();
    this.#configuration = undefined;
    this.#ticket = undefined;
  }
  /**
   * Authenticates on demand, sharing login without sharing caller cancellation.
   * @param options - Verb determines CSRF requirements; signal cancels only this waiter.
   * @returns Sensitive outbound authentication headers; never log them.
   * @throws {ProxmoxAuthenticationError} For expired or unusable sessions, including MFA.
   */
  async headers(options: RequestOptions): Promise<Record<string, string>> {
    const configuration = this.#configuration;
    if (!configuration) {
      throw new ProxmoxClosedError();
    }
    if (configuration.kind === "token") {
      return {
        Authorization: `PVEAPIToken=${configuration.credentials.id}=${configuration.credentials.secret}`,
      };
    }
    await waitForOperation(
      this.ensureSession(),
      options.signal,
      this.stop.signal,
    );
    return this.createSessionHeaders(options.method);
  }
  /**
   * Starts at most one on-demand login, clearing state only when that login settles.
   * @returns Shared login promise, or immediate success for a fresh existing session.
   */
  private ensureSession(): Promise<void> {
    if (
      this.#ticket &&
      (this.#ticket.expiresAt === undefined ||
        Date.now() < this.#ticket.expiresAt - REFRESH_SKEW_MS)
    ) {
      return Promise.resolve();
    }
    if (!this.#pending) {
      // Cleanup belongs to the shared operation, not to individual waiters.
      this.#pending = this.login().finally(() => {
        this.#pending = undefined;
      });
    }
    return this.#pending;
  }
  /**
   * Creates cookie and write CSRF headers only from validated credentials.
   * @param method - Native verb; GET needs no CSRF token.
   * @returns Sensitive header snapshot.
   */
  private createSessionHeaders(method: Method): Record<string, string> {
    if (!this.#configuration) {
      throw new ProxmoxClosedError();
    }
    if (!this.#ticket) {
      throw new ProxmoxAuthenticationError();
    }
    const headers: Record<string, string> = {
      Cookie: `PVEAuthCookie=${this.#ticket.ticket}`,
    };
    if (method !== "GET") {
      if (!this.#ticket.csrfToken) {
        throw new ProxmoxAuthenticationError();
      }
      headers.CSRFPreventionToken = this.#ticket.csrfToken;
    }
    return headers;
  }
  /**
   * Creates or renews a ticket once, without automatic retries or MFA bypass.
   * @returns When the session is usable; no challenge data is retained.
   * @throws {ProxmoxAuthenticationError} For an expired ticket lacking explicit renewal.
   */
  private async login(): Promise<void> {
    let username = this.#ticket?.renewAs;
    let password = this.#ticket?.ticket;
    if (this.#configuration?.kind === "password") {
      username = this.#configuration.credentials.username;
      password = this.#configuration.credentials.password;
    }
    if (!username || !password) {
      throw new ProxmoxAuthenticationError();
    }
    const result = await this.transport.request(
      {
        method: "POST",
        path: ["access", "ticket"],
        parameters: { username, password },
        signal: this.stop.signal,
      },
      {},
    );
    const credentials = parseSessionCredentials(result);
    if (this.#configuration?.kind === "ticket") {
      credentials.renewAs = username;
    }
    if (this.#configuration) {
      this.#ticket = credentials;
    }
  }
}
