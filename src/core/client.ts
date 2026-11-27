import { Session } from "../auth/session.js";
import { validateAuthentication } from "../auth/credentials.js";
import type { Authentication } from "../auth/index.js";
import { HttpsTransport } from "./transport.js";
import type {
  Transport,
  TransportOptions,
  RequestOptions,
  Method,
} from "./transport.js";
import { normalizeApiPath, prepareRequest, parseEndpoint } from "./request.js";
import type { ApiPath } from "./request.js";
import { requireRecord } from "./validation.js";
import { throwValidationError } from "../errors.js";
import { ProxmoxClosedError, ProxmoxCancellationError } from "../errors.js";
import { waitForOperation } from "./cancellation.js";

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
  get(path: ApiPath, options: RawOptions = {}): Promise<unknown> {
    return this.call("GET", path, options);
  }
  /** Submits a native write once; may start remote work. */
  post(path: ApiPath, options: RawOptions = {}): Promise<unknown> {
    return this.call("POST", path, options);
  }
  /** Updates native configuration once. */
  put(path: ApiPath, options: RawOptions = {}): Promise<unknown> {
    return this.call("PUT", path, options);
  }
  /** Explicitly deletes native resources; never retried. */
  delete(path: ApiPath, options: RawOptions = {}): Promise<unknown> {
    return this.call("DELETE", path, options);
  }
  /** Preserves native response data without claiming endpoint-specific types. */
  private async call(
    method: Method,
    path: ApiPath,
    options: RawOptions,
  ): Promise<unknown> {
    requireRecord(options, "request");
    return this.send(
      prepareRequest({ ...options, method, path: normalizeApiPath(path) }),
    );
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
  private readonly stop = new AbortController();
  /** Composes one session and transport. @param options - Trusted deployment settings. */
  constructor(options: ClientOptions) {
    requireRecord(options, "request");
    parseEndpoint(options.endpoint);
    const authentication = validateAuthentication(options.auth);
    if (
      options.transport !== undefined &&
      (!options.transport || typeof options.transport.request !== "function")
    ) {
      throwValidationError("transport", "type");
    }
    if (options.transport) {
      this.owned = undefined;
      this.transport = options.transport;
    } else {
      this.owned = new HttpsTransport(options);
      this.transport = this.owned;
    }
    this.session = new Session(authentication, this.transport);
    this.raw = new RawApi(this.send.bind(this));
  }
  /** Returns native version details from GET /version; requires authentication. */
  version(options: RawOptions = {}): Promise<unknown> {
    return this.raw.get(["version"], options);
  }
  /** Aborts owned requests and discards credentials; never cancels remote work. */
  async close(): Promise<void> {
    this.closed = true;
    this.stop.abort();
    this.session.close();
    this.owned?.close();
  }
  /** Applies authentication once, without retrying rejected requests. */
  private async send(options: RequestOptions): Promise<unknown> {
    if (this.closed) {
      throw new ProxmoxClosedError();
    }
    if (options.signal?.aborted) {
      throw new ProxmoxCancellationError();
    }
    const headers = await this.session.headers(options);
    // Authentication yields: shutdown or cancellation may have happened in the meantime.
    if (this.closed) {
      throw new ProxmoxClosedError();
    }
    if (options.signal?.aborted) {
      throw new ProxmoxCancellationError();
    }
    const signal = AbortSignal.any([
      this.stop.signal,
      ...(options.signal ? [options.signal] : []),
    ]);
    const operation = this.transport.request({ ...options, signal }, headers);
    return waitForOperation(
      operation,
      options.signal,
      this.stop.signal,
      options.method !== "GET",
    );
  }
}
