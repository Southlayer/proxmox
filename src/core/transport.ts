import { DEFAULT_CONCURRENCY } from "./limits.js";
import { gunzipSync } from "node:zlib";
import type { RequestBody } from "./body-types.js";
import { sendRequestBody } from "./request-body.js";
import { Agent, request } from "node:https";
import { validateHeaderName, validateHeaderValue } from "node:http";
import type { IncomingMessage } from "node:http";
import {
  ProxmoxError,
  ProxmoxAuthenticationError,
  ProxmoxPermissionError,
  ProxmoxApiError,
  ProxmoxResponseError,
  ProxmoxConnectionError,
  ProxmoxCancellationError,
  ProxmoxTimeoutError,
  ProxmoxClosedError,
  ProxmoxCapacityError,
  throwValidationError,
} from "../errors.js";
import { requireRecord, isRecord } from "./validation.js";
import type { ApiValidationField } from "../errors.js";
import {
  parseEndpoint,
  prepareRequest,
  serializeParameters,
  buildRequestUrl,
  validatePositiveInteger,
} from "./request.js";

/** Supported native API verbs. GET alone is treated as a read. */
export type Method = "GET" | "POST" | "PUT" | "DELETE";
/** Native scalars or string arrays encoded as repeated keys; compound fields remain strings. */
export type Parameters = Readonly<
  Record<string, string | number | boolean | readonly string[]>
>;
/** Native request settings. RawApi additionally accepts path strings. */
export interface RequestOptions {
  /** Explicit bounded multipart stream, POST only and mutually exclusive with parameters. */
  body?: RequestBody;
  /** Opt-in native JSON download without the usual data envelope (e.g. node journal). */
  responseFormat?: "native-json";

  /** Preserve the native success envelope (including pagination metadata); default false unwraps data. */
  responseEnvelope?: boolean;
  /** HTTP operation; writes are never retried. */
  method: Method;
  /** Decoded individual path segments. */
  path: readonly string[];
  /** Query for GET/DELETE, form body for POST/PUT. */
  parameters?: Parameters;
  /** Stops local waiting; does not cancel remote operations. */
  signal?: AbortSignal;
}
/** Caller-owned injectable response boundary; no endpoint-specific type assertions. */
export interface Transport {
  /**
   * Performs one request and consumes its response.
   * @param options - Validated request snapshot.
   * @param headers - Sensitive authentication headers; never log or retain them unnecessarily.
   * @returns Unwrapped native data, including null or undefined for empty success.
   * @throws {ProxmoxError} For validation, HTTP, network or cancellation failures.
   */
  request(
    options: RequestOptions,
    headers: Readonly<Record<string, string>>,
  ): Promise<unknown>;
}
/** Explicit client-local TLS trust policy. */
export interface TlsOptions {
  /** PEM trust roots replacing system defaults; cannot be combined with top-level ca. */
  ca?: string;
  /** Verify certificates and hostnames by default. False is only for isolated test infrastructure. */
  rejectUnauthorized?: boolean;
}
/** Client-local HTTPS settings. Endpoint and CA are trusted deployment configuration. */
export interface TransportOptions {
  /** HTTPS origin or exact /api2/json base; no credentials, query or fragment. */
  endpoint: string;
  /** Owned transport TLS policy; never changes process-global trust. */
  tls?: TlsOptions;
  /** PEM trust roots replacing defaults; hostname verification is still required. */
  ca?: string;
  /** Deadline covering connection and response consumption; default 15000 milliseconds. */
  timeoutMs?: number;
  /** Maximum response bytes buffered per request; default 1 MiB. */
  maxResponseBytes?: number;
  /** Maximum active requests; excess requests fail without queuing. Default 16. */
  concurrency?: number;
}
/** Default request deadline in milliseconds. */
const DEFAULT_TIMEOUT_MS = 15_000;
/** Default response cap in bytes. */
const DEFAULT_RESPONSE_BYTES = 1024 * 1024;
/** Default active request cap. */

/** Safe parameter names from the pinned ticket schema; unknown server keys are omitted. */
const SAFE_VALIDATION_FIELDS: readonly ApiValidationField[] = [
  "username",
  "realm",
  "password",
  "otp",
  "path",
  "privs",
  "new-format",
  "tfa-challenge",
];

/**
 * Retains only known parameter identifiers from upstream validation errors.
 * @param body - Bounded upstream bytes; values/messages are never copied.
 * @returns Allowlisted names in deterministic order, or no details for invalid envelopes.
 */
function extractValidationFields(body: Buffer): readonly ApiValidationField[] {
  try {
    const parsed: unknown = JSON.parse(body.toString("utf8"));
    if (!isRecord(parsed) || !isRecord(parsed.errors)) {
      return [];
    }
    const errors = parsed.errors;
    return SAFE_VALIDATION_FIELDS.filter((field) =>
      Object.hasOwn(errors, field),
    );
  } catch {
    return [];
  }
}

/**
 * Validates and copies outbound headers without exposing unsafe native exceptions.
 * @param headers - Header record supplied by authentication or transport callers.
 * @returns Header snapshot.
 */
function prepareHeaders(
  headers: Readonly<Record<string, string>>,
): Record<string, string> {
  requireRecord(headers, "headers");
  const result: Record<string, string> = {};
  for (const [name, value] of Object.entries(headers)) {
    if (
      typeof value !== "string" ||
      ["host", "content-length", "transfer-encoding"].includes(
        name.toLowerCase(),
      )
    ) {
      throwValidationError("headers", "format");
    }
    try {
      validateHeaderName(name);
      validateHeaderValue(name, value);
    } catch {
      throwValidationError("headers", "format");
    }
    Object.defineProperty(result, name, {
      value,
      enumerable: true,
      writable: true,
      configurable: true,
    });
  }
  return result;
}
/**
 * Classifies HTTP failures conservatively for submitted writes.
 * @param status - Received HTTP status.
 * @param isWrite - A write was submitted.
 * @param body - Bounded error bytes used only to extract allowlisted identifiers.
 * @returns Safe subclass; ambiguous non-auth failures require reconciliation.
 */
function classifyHttpError(
  status: number,
  isWrite: boolean,
  body: Buffer,
): ProxmoxError {
  if (status === 401) {
    return new ProxmoxAuthenticationError(status);
  }
  if (status === 403) {
    return new ProxmoxPermissionError(status);
  }
  return new ProxmoxApiError(status, isWrite, extractValidationFields(body));
}
/**
 * Distinguishes empty success, null data and missing/malformed data envelopes.
 * @param body - Bounded response bytes.
 * @param isWrite - Submitted write may have executed despite an unreadable response.
 * @param envelope - Whether to retain native pagination metadata.
 * @returns Native data, or undefined for an empty response.
 */
function parseResponseBody(
  body: Buffer,
  isWrite: boolean,
  envelope: boolean,
  direct = false,
): unknown {
  if (body.length === 0) {
    return undefined;
  }
  try {
    const parsed: unknown = JSON.parse(body.toString("utf8"));
    if (direct) {
      return parsed;
    }
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !Object.hasOwn(parsed, "data")
    ) {
      throw new Error();
    }
    return envelope ? parsed : Reflect.get(parsed, "data");
  } catch {
    throw new ProxmoxResponseError(isWrite);
  }
}
/**
 * Consumes a bounded response, destroying the stream on failure.
 * @param response - Native stream, without text encoding configured.
 * @param limit - Maximum buffered bytes.
 * @param isWrite - Whether an unreadable response leaves a write outcome unknown.
 * @returns Complete response bytes.
 */
async function readResponseBody(
  response: IncomingMessage,
  limit: number,
  isWrite: boolean,
): Promise<Buffer> {
  const chunks: Buffer[] = [];
  let size = 0;
  try {
    for await (const chunk of response) {
      // IncomingMessage returns Buffers because no text encoding is configured.
      const bytes: Buffer = chunk;
      size += bytes.length;
      if (size > limit) {
        throw new ProxmoxResponseError(isWrite);
      }
      chunks.push(bytes);
    }
    return Buffer.concat(chunks);
  } catch (error) {
    response.destroy();
    if (error instanceof ProxmoxError) {
      throw error;
    }
    throw new ProxmoxConnectionError(isWrite);
  }
}
/** Owned HTTPS pool with explicit trust verification, bounded admission and no retries. */
export class HttpsTransport implements Transport {
  private readonly agent: Agent;
  private readonly rejectUnauthorized: boolean;
  private readonly base: URL;
  private readonly stop = new AbortController();
  private active = 0;
  private readonly timeout: number;
  private readonly limit: number;
  private readonly concurrency: number;

  /**
   * Validates settings synchronously; opens no connection.
   * @param options - Trusted deployment settings.
   * @throws {ProxmoxValidationError} For invalid JavaScript inputs.
   */
  constructor(options: TransportOptions) {
    requireRecord(options, "request");
    this.base = parseEndpoint(options.endpoint);
    this.timeout = validatePositiveInteger(
      options.timeoutMs === undefined ? DEFAULT_TIMEOUT_MS : options.timeoutMs,
      "timeoutMs",
    );
    this.limit = validatePositiveInteger(
      options.maxResponseBytes === undefined
        ? DEFAULT_RESPONSE_BYTES
        : options.maxResponseBytes,
      "maxResponseBytes",
    );
    this.concurrency = validatePositiveInteger(
      options.concurrency === undefined
        ? DEFAULT_CONCURRENCY
        : options.concurrency,
      "concurrency",
    );
    const tls = resolveTlsOptions(options);
    this.rejectUnauthorized = tls.rejectUnauthorized;
    this.agent = new Agent({
      keepAlive: true,
      maxSockets: this.concurrency,
      rejectUnauthorized: this.rejectUnauthorized,
      ...(tls.ca === undefined ? {} : { ca: tls.ca }),
    });
  }
  /** Aborts local requests and destroys owned sockets; never cancels remote tasks. Idempotent. */
  close(): void {
    this.stop.abort();
    this.agent.destroy();
  }
  /**
   * Validates and submits one native request without retrying.
   * @param options - Decoded path, native parameters and optional cancellation.
   * @param headers - Authentication headers; invalid values fail before submission.
   * @returns Unwrapped unknown native data.
   * @throws {ProxmoxError} Includes outcomeUnknown for writes submitted without a usable outcome.
   */
  async request(
    options: RequestOptions,
    headers: Readonly<Record<string, string>>,
  ): Promise<unknown> {
    this.checkAdmission();
    const prepared = prepareRequest(options);
    const requestHeaders = prepareHeaders(headers);
    const parameters = serializeParameters(prepared);
    let body: string | RequestBody | undefined;
    let query: string | undefined;
    if (prepared.body) {
      body = prepared.body;
      requestHeaders["content-type"] = body.contentType;
      requestHeaders["content-length"] = String(body.byteLength);
    } else if (prepared.method === "POST" || prepared.method === "PUT") {
      body = parameters;
      requestHeaders["content-type"] = "application/x-www-form-urlencoded";
    } else {
      query = parameters;
    }
    const url = buildRequestUrl(this.base.origin, prepared.path, query);
    return this.executeWithDeadline(url, prepared, requestHeaders, body);
  }
  /** Rejects shutdown or overload without installing timers or opening sockets. */
  private checkAdmission(): void {
    if (this.stop.signal.aborted) {
      throw new ProxmoxClosedError();
    }
    if (this.active >= this.concurrency) {
      throw new ProxmoxCapacityError();
    }
  }
  /**
   * Owns the request deadline and active slot until response consumption settles.
   * @param url - Validated destination.
   * @param options - Validated request snapshot.
   * @param headers - Validated header snapshot.
   * @param body - Encoded form body, if any.
   * @returns Native response data.
   */
  private async executeWithDeadline(
    url: URL,
    options: RequestOptions,
    headers: Record<string, string>,
    body?: string | RequestBody,
  ): Promise<unknown> {
    const deadline = new AbortController();
    const signals = [this.stop.signal, deadline.signal];
    if (options.signal) {
      signals.push(options.signal);
    }
    const signal = AbortSignal.any(signals);
    if (signal.aborted) {
      throw this.classifyAbort(options, deadline.signal, false);
    }
    // This request owns its timer; all completion paths clear it.
    const timer = setTimeout(() => deadline.abort(), this.timeout);
    this.active++;
    try {
      return await this.executeRequest(
        url,
        options,
        headers,
        body,
        signal,
        deadline.signal,
      );
    } finally {
      clearTimeout(timer);
      this.active--;
    }
  }
  /**
   * Distinguishes shutdown, caller cancellation, deadline and connection failure.
   * @param options - Caller signal and verb.
   * @param deadline - Request-owned deadline signal.
   * @param outcomeUnknown - Whether a submitted write is unresolved.
   * @returns Safe error subclass without attaching native reasons.
   */
  private classifyAbort(
    options: RequestOptions,
    deadline: AbortSignal,
    outcomeUnknown: boolean,
  ): ProxmoxError {
    if (this.stop.signal.aborted) {
      return new ProxmoxClosedError(outcomeUnknown);
    }
    if (options.signal?.aborted) {
      return new ProxmoxCancellationError(outcomeUnknown);
    }
    if (deadline.aborted) {
      return new ProxmoxTimeoutError(outcomeUnknown);
    }
    return new ProxmoxConnectionError(outcomeUnknown);
  }
  /**
   * Consumes the body before interpreting HTTP status so rejected responses release sockets.
   * @param response - Native response stream.
   * @param isWrite - Submitted write whose outcome may be unknown.
   * @param envelope - Whether to retain native pagination metadata.
   * @returns Parsed data on success.
   */
  private async consumeResponse(
    response: IncomingMessage,
    isWrite: boolean,
    envelope: boolean,
    direct = false,
  ): Promise<unknown> {
    let body = await readResponseBody(response, this.limit, isWrite);
    if (response.headers["content-encoding"] === "gzip") {
      try {
        body = gunzipSync(body, { maxOutputLength: this.limit });
      } catch {
        throw new ProxmoxResponseError(isWrite);
      }
    } else if (
      response.headers["content-encoding"] &&
      response.headers["content-encoding"] !== "identity"
    ) {
      throw new ProxmoxResponseError(isWrite);
    }
    const status = response.statusCode ?? 0;
    if (status < 200 || status >= 300) {
      throw classifyHttpError(status, isWrite, body);
    }
    return parseResponseBody(body, isWrite, envelope, direct);
  }
  /**
   * Bridges native HTTPS events while preserving cancellation during response reads.
   * @param url - Validated destination confined to the deployment origin.
   * @param options - Validated request.
   * @param headers - Sensitive header snapshot.
   * @param body - Optional encoded form.
   * @param signal - Combined caller, close and deadline signal.
   * @param deadline - Request-owned timeout signal.
   * @returns Native data after bounded consumption.
   */
  private async executeRequest(
    url: URL,
    options: RequestOptions,
    headers: Record<string, string>,
    body: string | RequestBody | undefined,
    signal: AbortSignal,
    deadline: AbortSignal,
  ): Promise<unknown> {
    let submitted = false;
    try {
      // Node owns TLS hostname checks, socket pooling and abort-driven cleanup.
      const outgoingRequest = request(url, {
        method: options.method,
        agent: this.agent,
        signal,
        headers,
        rejectUnauthorized: this.rejectUnauthorized,
      });
      let completed = false;
      try {
        const received = new Promise<unknown>((resolve, reject) => {
          outgoingRequest.once("response", (response) => {
            this.consumeResponse(
              response,
              options.method !== "GET",
              options.responseEnvelope === true,
              options.responseFormat === "native-json",
            ).then(resolve, reject);
          });
          outgoingRequest.once("error", reject);
        });
        submitted = true;
        let uploaded: Promise<void>;
        if (typeof body === "object") {
          uploaded = sendRequestBody(body, outgoingRequest, signal);
        } else {
          outgoingRequest.end(body);
          uploaded = Promise.resolve();
        }
        // A premature server response cannot acknowledge an incompletely sent file.
        const [value] = await Promise.all([received, uploaded]);
        completed = true;
        return value;
      } finally {
        // Failure in either direction releases the socket and any active upload pipeline.
        if (!completed) {
          outgoingRequest.destroy();
        }
      }
    } catch (error) {
      const outcomeUnknown = submitted && options.method !== "GET";
      if (signal.aborted) {
        throw this.classifyAbort(options, deadline, outcomeUnknown);
      }
      if (error instanceof ProxmoxError) {
        throw error;
      }
      throw new ProxmoxConnectionError(outcomeUnknown);
    }
  }
}

/**
 * Validates trust settings before allocating an agent; errors never retain PEM values.
 * @param options - Trusted application transport configuration.
 * @returns An independent TLS policy snapshot with verification enabled by default.
 */
export function resolveTlsOptions(options: TransportOptions): {
  /** Validated PEM roots, if supplied. */
  ca?: string;
  /** Explicit verification policy. */
  rejectUnauthorized: boolean;
} {
  if (options.tls !== undefined) {
    requireRecord(options.tls, "tls");
    for (const key of Object.keys(options.tls)) {
      if (key !== "ca" && key !== "rejectUnauthorized") {
        throwValidationError("tls", "format");
      }
    }
    if (
      options.tls.rejectUnauthorized !== undefined &&
      typeof options.tls.rejectUnauthorized !== "boolean"
    ) {
      throwValidationError("tls", "type");
    }
  }
  if (options.ca !== undefined && options.tls?.ca !== undefined) {
    throwValidationError("tls", "format");
  }
  const ca = options.ca ?? options.tls?.ca;
  if (ca !== undefined && (typeof ca !== "string" || !ca.trim())) {
    throwValidationError("ca", "format");
  }
  const rejectUnauthorized = options.tls?.rejectUnauthorized ?? true;
  if (typeof rejectUnauthorized !== "boolean") {
    throwValidationError("tls", "type");
  }
  if (ca !== undefined && !rejectUnauthorized) {
    throwValidationError("tls", "format");
  }
  return { ...(ca === undefined ? {} : { ca }), rejectUnauthorized };
}
