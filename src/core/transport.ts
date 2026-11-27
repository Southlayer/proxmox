import { Agent, request } from "node:https";
import type { IncomingMessage } from "node:http";
import { ProxmoxError, throwValidationError } from "../errors.js";
import type { ErrorCode } from "../errors.js";

/** Native HTTP verbs supported by the API escape hatch. */
export type Method = "GET" | "POST" | "PUT" | "DELETE";
/** Native scalar parameters; compound fields are serialized by the caller. */
export type Parameters = Readonly<Record<string, string | number | boolean>>;
/** A native request with decoded path segments. */
export interface RequestOptions {
  /** HTTP operation. */
  method: Method;
  /** Individual unencoded segments; transport encodes them exactly once. */
  path: readonly string[];
  /** Query for GET/DELETE, form body for POST/PUT. */
  parameters?: Parameters;
  /** Cancels local waiting, without cancelling remote operations. */
  signal?: AbortSignal;
}
/** Injectable response boundary; injected transports remain caller-owned. */
export interface Transport {
  /** Returns unwrapped data, without claiming endpoint-specific types. */
  request(
    options: RequestOptions,
    headers: Readonly<Record<string, string>>,
  ): Promise<unknown>;
}
/** HTTPS settings; certificate and hostname verification remain enabled. */
export interface TransportOptions {
  /** Trusted origin or exact /api2/json base. */
  endpoint: string;
  /** Explicit PEM trust roots, replacing default roots. */
  ca?: string;
  /** Deadline for connection and response consumption; default 15000 ms. */
  timeoutMs?: number;
  /** Response byte limit; default 1 MiB. */
  maxResponseBytes?: number;
  /** Active request limit; excess requests fail immediately. Default 16. */
  concurrency?: number;
}

/** Validates a positive setting accepted by Node timers and request limits. */
function validatePositiveInteger(value: number): number {
  if (!Number.isSafeInteger(value) || value < 1 || value > 2_147_483_647) {
    throwValidationError();
  }
  return value;
}

/** Accepts only HTTPS deployment origins and the documented API base. */
function parseEndpoint(endpoint: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(endpoint);
  } catch {
    throwValidationError();
  }
  if (
    parsed.protocol !== "https:" ||
    parsed.username ||
    parsed.password ||
    parsed.search ||
    parsed.hash ||
    !["/", "/api2/json", "/api2/json/"].includes(parsed.pathname)
  ) {
    throwValidationError();
  }
  return parsed;
}

/** Rejects traversal and control characters before encoding decoded segments. */
function validateRequestPath(options: RequestOptions): void {
  if (!["GET", "POST", "PUT", "DELETE"].includes(options.method)) {
    throwValidationError();
  }
  for (const segment of options.path) {
    if (
      !segment ||
      segment === "." ||
      segment === ".." ||
      /[\\\u0000-\u001f]/u.test(segment)
    ) {
      throwValidationError();
    }
  }
}

/** Serializes native scalar parameters, preserving false and zero. */
function serializeParameters(options: RequestOptions): string {
  const form = new URLSearchParams();
  const usesQuery = options.method === "GET" || options.method === "DELETE";
  for (const [key, value] of Object.entries(options.parameters ?? {})) {
    if (
      !["string", "number", "boolean"].includes(typeof value) ||
      (typeof value === "number" && !Number.isFinite(value))
    ) {
      throwValidationError();
    }
    if (usesQuery && /password|secret|ticket|token/i.test(key)) {
      throwValidationError();
    }
    let serializedValue = String(value);
    if (typeof value === "boolean") {
      serializedValue = String(Number(value));
    }
    form.set(key, serializedValue);
  }
  return form.toString();
}

/** Constructs a destination restricted to the configured origin and API root. */
function buildRequestUrl(
  origin: string,
  path: readonly string[],
  query?: string,
): URL {
  const url = new URL(origin);
  url.pathname = "/api2/json/" + path.map(encodeURIComponent).join("/");
  if (query !== undefined) {
    url.search = query;
  }
  return url;
}

/** Classifies only known HTTP auth failures; remote messages are withheld. */
function classifyHttpError(status: number): ProxmoxError {
  let code: ErrorCode = "api";
  if (status === 401) {
    code = "authentication";
  } else if (status === 403) {
    code = "permission";
  }
  return new ProxmoxError(code, "API request rejected.", status);
}

/** Distinguishes empty success, null data and a missing/malformed envelope. */
function parseResponseBody(body: Buffer): unknown {
  if (body.length === 0) {
    return undefined;
  }
  try {
    const parsed: unknown = JSON.parse(body.toString("utf8"));
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !Object.hasOwn(parsed, "data")
    ) {
      throw new Error();
    }
    return Reflect.get(parsed, "data");
  } catch {
    throw new ProxmoxError("response", "Invalid API response envelope.");
  }
}

/** Consumes bounded response bytes; destroys the stream on overflow. */
async function readResponseBody(
  response: IncomingMessage,
  limit: number,
  method: Method,
): Promise<Buffer> {
  const chunks: Buffer[] = [];
  let size = 0;
  try {
    for await (const chunk of response) {
      // IncomingMessage has no text encoding configured, so chunks are Buffers.
      const bytes: Buffer = chunk;
      size += bytes.length;
      if (size > limit) {
        throw new ProxmoxError("response", "Response exceeds byte limit.");
      }
      chunks.push(bytes);
    }
    return Buffer.concat(chunks);
  } catch (error) {
    response.destroy();
    if (error instanceof ProxmoxError) {
      throw error;
    }
    throw new ProxmoxError(
      "connection",
      "Response interrupted.",
      undefined,
      method !== "GET",
    );
  }
}

/** Owns a bounded HTTPS pool, without redirects, retries or idle requests. */
export class HttpsTransport implements Transport {
  private readonly agent: Agent;
  private readonly base: URL;
  private readonly stop = new AbortController();
  private active = 0;
  private readonly timeout: number;
  private readonly limit: number;
  private readonly concurrency: number;

  /** Validates deployment settings synchronously; opens no connection. */
  constructor(options: TransportOptions) {
    this.base = parseEndpoint(options.endpoint);
    this.timeout = validatePositiveInteger(options.timeoutMs ?? 15000);
    this.limit = validatePositiveInteger(options.maxResponseBytes ?? 1048576);
    this.concurrency = validatePositiveInteger(options.concurrency ?? 16);
    this.agent = new Agent({
      keepAlive: true,
      maxSockets: this.concurrency,
      ...(options.ca === undefined ? {} : { ca: options.ca }),
    });
  }

  /** Aborts local requests and destroys only this pool; idempotent. */
  close(): void {
    this.stop.abort();
    this.agent.destroy();
  }

  /** Validates and prepares one request, retaining its slot until consumption ends. */
  async request(
    options: RequestOptions,
    headers: Readonly<Record<string, string>>,
  ): Promise<unknown> {
    this.checkAdmission();
    validateRequestPath(options);
    const parameters = serializeParameters(options);
    let body: string | undefined;
    let query: string | undefined;
    if (options.method === "POST" || options.method === "PUT") {
      body = parameters;
    } else {
      query = parameters;
    }
    const url = buildRequestUrl(this.base.origin, options.path, query);
    const deadline = new AbortController();
    // The timer belongs to this request and is always cleared after consumption.
    const timer = setTimeout(() => deadline.abort(), this.timeout);
    const signals = [this.stop.signal, deadline.signal];
    if (options.signal) {
      signals.push(options.signal);
    }
    this.active++;
    try {
      return await this.executeRequest(
        url,
        options,
        headers,
        body,
        AbortSignal.any(signals),
        deadline.signal,
      );
    } finally {
      clearTimeout(timer);
      this.active--;
    }
  }

  /** Rejects closed or overloaded clients without creating a queue or timer. */
  private checkAdmission(): void {
    if (this.stop.signal.aborted) {
      throw new ProxmoxError("closed", "Client is closed.");
    }
    if (this.active >= this.concurrency) {
      throw new ProxmoxError("capacity", "Request capacity exceeded.");
    }
  }

  /** Prioritizes close, caller cancellation and deadline over network failure. */
  private classifyRequestError(
    options: RequestOptions,
    deadline: AbortSignal,
  ): ProxmoxError {
    let code: ErrorCode = "connection";
    if (this.stop.signal.aborted) {
      code = "closed";
    } else if (options.signal?.aborted) {
      code = "cancelled";
    } else if (deadline.aborted) {
      code = "timeout";
    }
    return new ProxmoxError(
      code,
      "Request did not complete.",
      undefined,
      options.method !== "GET",
    );
  }

  /** Consumes the body before checking status so rejected responses release sockets. */
  private async consumeResponse(
    response: IncomingMessage,
    method: Method,
  ): Promise<unknown> {
    const body = await readResponseBody(response, this.limit, method);
    const status = response.statusCode ?? 0;
    if (status < 200 || status >= 300) {
      throw classifyHttpError(status);
    }
    return parseResponseBody(body);
  }

  /** Bridges native HTTPS events to the bounded response-consumption workflow. */
  private executeRequest(
    url: URL,
    options: RequestOptions,
    headers: Readonly<Record<string, string>>,
    body: string | undefined,
    signal: AbortSignal,
    deadline: AbortSignal,
  ): Promise<unknown> {
    const requestHeaders = { ...headers };
    if (body !== undefined) {
      requestHeaders["content-type"] = "application/x-www-form-urlencoded";
    }
    // Native HTTPS owns TLS, connection reuse and abort-driven socket cleanup.
    return new Promise<unknown>((resolve, reject) => {
      const outgoingRequest = request(url, {
        method: options.method,
        agent: this.agent,
        signal,
        headers: requestHeaders,
      });
      // Consumption runs separately, keeping event handlers shallow.
      outgoingRequest.on("response", (response) => {
        this.consumeResponse(response, options.method).then(resolve, reject);
      });
      // Never attach native errors, which can contain sensitive connection details.
      outgoingRequest.on("error", () => {
        reject(this.classifyRequestError(options, deadline));
      });
      outgoingRequest.end(body);
    });
  }
}
