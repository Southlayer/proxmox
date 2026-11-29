import { prepareRequestBody } from "./request-body.js";
import { throwValidationError } from "../errors.js";
import type { ValidationField } from "../errors.js";
import { requireRecord, validateSignal } from "./validation.js";
import type { RequestOptions } from "./transport.js";

/** Maximum integer delay accepted by Node timers. */
const MAX_TIMER_MS = 2_147_483_647;
/** Exact credential keys forbidden in URLs; names such as tokenid remain usable. */
const CREDENTIAL_QUERY_KEYS = new Set([
  "password",
  "cipassword",
  "secret",
  "ticket",
  "csrfpreventiontoken",
  "authorization",
  "cookie",
  "token",
]);

/**
 * Validates a bounded positive setting.
 * @param value - Timer, byte or concurrency setting.
 * @param field - Fixed diagnostic location.
 * @returns Validated setting.
 */
export function validatePositiveInteger(
  value: number,
  field: ValidationField,
): number {
  if (!Number.isSafeInteger(value) || value < 1 || value > MAX_TIMER_MS) {
    throwValidationError(field, "range");
  }
  return value;
}
/**
 * Accepts only HTTPS origins and the documented API base.
 * @param endpoint - Trusted deployment configuration.
 * @returns Parsed endpoint.
 * @throws {ProxmoxValidationError} For credentials, queries, fragments or unsupported paths.
 */
export function parseEndpoint(endpoint: string): URL {
  if (
    typeof endpoint !== "string" ||
    !/^https:\/\/[^/?#\\\s]+(?:\/(?:api2\/json\/?)?)?$/i.test(endpoint)
  ) {
    throwValidationError("endpoint", "format");
  }
  let parsed: URL;
  try {
    parsed = new URL(endpoint);
  } catch {
    throwValidationError("endpoint", "format");
  }
  if (
    parsed.protocol !== "https:" ||
    parsed.username ||
    parsed.password ||
    parsed.search ||
    parsed.hash ||
    !["/", "/api2/json", "/api2/json/"].includes(parsed.pathname) ||
    /[\\?#\s]/u.test(endpoint)
  ) {
    throwValidationError("endpoint", "format");
  }
  return parsed;
}
/** Decoded path segments or an API-root-relative path string. */
export type ApiPath = readonly string[] | string;

/**
 * Normalizes paths without URL traversal normalization or origin changes.
 * @param path - Decoded segments, or percent-encoded string segments with optional leading slash.
 * @returns Fresh decoded segments; an empty path denotes the API root.
 * @throws {ProxmoxValidationError} For absolute URLs, traversal, query, fragment or invalid encoding.
 */
export function normalizeApiPath(path: ApiPath): readonly string[] {
  let segments: unknown[];
  if (typeof path === "string") {
    if (
      /^[a-z][a-z0-9+.-]*:/i.test(path) ||
      path.startsWith("//") ||
      /[\\?#\s]/u.test(path)
    ) {
      throwValidationError("path", "format");
    }
    const relativePath = path.replace(/^\//, "");
    try {
      segments =
        relativePath === ""
          ? []
          : relativePath.split("/").map(decodeURIComponent);
    } catch {
      throwValidationError("path", "format");
    }
  } else {
    if (!Array.isArray(path)) {
      throwValidationError("path", "type");
    }
    segments = [...path];
  }
  const validated: string[] = [];
  for (const segment of segments) {
    if (
      typeof segment !== "string" ||
      !segment ||
      !segment.isWellFormed() ||
      segment.split("/").includes(".") ||
      segment.split("/").includes("..") ||
      /[\\\u0000-\u001f\u007f]/u.test(segment)
    ) {
      throwValidationError("path", "format");
    }
    validated.push(segment);
  }
  return validated;
}
/**
 * Validates and snapshots requests before asynchronous authentication.
 * @param options - Native method, decoded path, native parameters and signal.
 * @returns Snapshot insulated from caller mutations.
 */
export function prepareRequest(options: RequestOptions): RequestOptions {
  requireRecord(options, "request");
  if (!["GET", "POST", "PUT", "DELETE"].includes(options.method)) {
    throwValidationError("request", "format");
  }
  validateSignal(options.signal);
  if (
    options.responseFormat !== undefined &&
    (options.responseFormat !== "native-json" ||
      options.responseEnvelope !== undefined)
  ) {
    throwValidationError("request", "format");
  }
  if (
    options.responseEnvelope !== undefined &&
    typeof options.responseEnvelope !== "boolean"
  ) {
    throwValidationError("request", "type");
  }
  if (
    options.body !== undefined &&
    (options.method !== "POST" || options.parameters !== undefined)
  ) {
    throwValidationError("request", "format");
  }
  const body =
    options.body === undefined ? undefined : prepareRequestBody(options.body);
  const path = normalizeApiPath(options.path);
  serializeParameters(options);
  return {
    ...options,
    ...(body === undefined ? {} : { body }),
    path,
    ...(options.parameters === undefined
      ? {}
      : {
          parameters: Object.fromEntries(
            Object.entries(options.parameters).map(([key, value]) => [
              key,
              Array.isArray(value) ? [...value] : value,
            ]),
          ),
        }),
  };
}
/**
 * Encodes scalars once, preserving false/zero, and string arrays as ordered repeated keys.
 * @param options - GET/DELETE use query strings; POST/PUT use forms.
 * @returns Form-encoded parameters.
 * @throws {ProxmoxValidationError} For unsupported values, empty arrays or credential query keys.
 */
export function serializeParameters(
  options: Pick<RequestOptions, "method" | "parameters">,
): string {
  const form = new URLSearchParams();
  const usesQuery = options.method === "GET" || options.method === "DELETE";
  if (options.parameters !== undefined) {
    requireRecord(options.parameters, "parameters");
  }
  for (const [key, value] of Object.entries(options.parameters ?? {})) {
    if (usesQuery && CREDENTIAL_QUERY_KEYS.has(key.toLowerCase())) {
      throwValidationError("parameters", "sensitive-query");
    }
    if (Array.isArray(value)) {
      if (
        value.length === 0 ||
        value.some((entry: unknown) => typeof entry !== "string")
      ) {
        throwValidationError("parameters", "type");
      }
      for (const entry of value) {
        form.append(key, entry);
      }
      continue;
    }
    if (
      !["string", "number", "boolean"].includes(typeof value) ||
      (typeof value === "number" && !Number.isFinite(value))
    ) {
      throwValidationError("parameters", "type");
    }
    let serializedValue = String(value);
    if (typeof value === "boolean") {
      serializedValue = String(Number(value));
    }
    form.set(key, serializedValue);
  }
  return form.toString();
}
/**
 * Builds a destination restricted to the configured origin and API root.
 * @param origin - Validated deployment origin.
 * @param path - Validated decoded segments.
 * @param query - Already encoded parameters for query verbs.
 * @returns URL with each segment encoded once.
 */
export function buildRequestUrl(
  origin: string,
  path: readonly string[],
  query?: string,
): URL {
  const url = new URL(origin);
  try {
    url.pathname = "/api2/json/" + path.map(encodeURIComponent).join("/");
  } catch {
    throwValidationError("path", "format");
  }
  if (query !== undefined) {
    url.search = query;
  }
  return url;
}
