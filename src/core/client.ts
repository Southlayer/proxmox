import { Session } from "../auth/index.js";
import type { Authentication } from "../auth/index.js";
import { HttpsTransport } from "./transport.js";
import type {
  Transport,
  TransportOptions,
  RequestOptions,
  Method,
} from "./transport.js";
import { ProxmoxError } from "../errors.js";

/** Client configuration. */
export interface ClientOptions extends TransportOptions {
  /** Credentials scoped to this cluster. */
  auth: Authentication;
  /** Optional caller-owned transport, never closed by this client. */
  transport?: Transport;
}
/** Raw request settings; method is provided by the verb helper. */
export type RawOptions = Omit<RequestOptions, "method" | "path">;
/** Native API access. Use decoded segments, e.g. ['nodes', node, 'status']. */
export class RawApi {
  /** Shares the client's authenticated request callback. */
  constructor(private send: (options: RequestOptions) => Promise<unknown>) {}
  /** Reads native data; permissions depend on the chosen endpoint. */
  get(path: readonly string[], options: RawOptions = {}): Promise<unknown> {
    return this.call("GET", path, options);
  }
  /** Submits a native write once; may start remote work. */
  post(path: readonly string[], options: RawOptions = {}): Promise<unknown> {
    return this.call("POST", path, options);
  }
  /** Updates native configuration once. */
  put(path: readonly string[], options: RawOptions = {}): Promise<unknown> {
    return this.call("PUT", path, options);
  }
  /** Explicitly deletes native resources; never retried. */
  delete(path: readonly string[], options: RawOptions = {}): Promise<unknown> {
    return this.call("DELETE", path, options);
  }
  /** Preserves native response data without claiming endpoint-specific types. */
  private call(
    method: Method,
    path: readonly string[],
    options: RawOptions,
  ): Promise<unknown> {
    return this.send({ ...options, method, path });
  }
}
/** Independent cluster client; construction performs no I/O. */
export class ProxmoxClient {
  /** Authenticated low-level API; responses remain unknown. */
  readonly raw: RawApi;
  private readonly transport: Transport;
  private readonly owned: HttpsTransport | undefined;
  private readonly session: Session;
  private closed = false;
  /** Composes one session and transport. @param options - Trusted deployment settings. */
  constructor(options: ClientOptions) {
    if (options.transport) {
      this.owned = undefined;
      this.transport = options.transport;
    } else {
      this.owned = new HttpsTransport(options);
      this.transport = this.owned;
    }
    this.session = new Session(structuredClone(options.auth), this.transport);
    this.raw = new RawApi(this.send.bind(this));
  }
  /** Returns native version details from GET /version; requires authentication. */
  version(options: RawOptions = {}): Promise<unknown> {
    return this.raw.get(["version"], options);
  }
  /** Aborts owned requests and discards credentials; never cancels remote work. */
  async close(): Promise<void> {
    this.closed = true;
    this.session.close();
    this.owned?.close();
  }
  /** Applies authentication once, without retrying rejected requests. */
  private async send(options: RequestOptions): Promise<unknown> {
    if (this.closed) {
      throw new ProxmoxError("closed", "Client is closed.");
    }
    const headers = await this.session.headers(options);
    return this.transport.request(options, headers);
  }
}
