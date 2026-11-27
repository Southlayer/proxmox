import { Readable, Transform } from "node:stream";
import type { TransformCallback } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { ClientRequest } from "node:http";
import { requireRecord } from "./validation.js";
import { ProxmoxConnectionError, throwValidationError } from "../errors.js";

import type { RequestBody } from "./body-types.js";

/** Validates and snapshots upload metadata without opening a file or consuming a stream. */
export function prepareRequestBody(value: RequestBody): RequestBody {
  requireRecord(value, "request");
  if (
    !Number.isSafeInteger(value.byteLength) ||
    value.byteLength < 1 ||
    typeof value.contentType !== "string" ||
    !/^multipart\/form-data; boundary=[a-zA-Z0-9-]{16,70}$/.test(
      value.contentType,
    ) ||
    typeof value.createStream !== "function"
  ) {
    throwValidationError("request", "format");
  }
  return {
    byteLength: value.byteLength,
    contentType: value.contentType,
    createStream: value.createStream,
  };
}
/** Enforces exact outbound bytes and propagates backpressure through the existing HTTPS request. */
export async function sendRequestBody(
  body: RequestBody,
  destination: ClientRequest,
  signal: AbortSignal,
): Promise<void> {
  let count = 0;
  const input = body.createStream();
  if (
    input === null ||
    typeof input !== "object" ||
    typeof input[Symbol.asyncIterator] !== "function"
  ) {
    throwValidationError("request", "type");
  }
  const source =
    input instanceof Readable
      ? input
      : Readable.from(input, { objectMode: false, highWaterMark: 64 * 1024 });
  const bounded = new Transform({
    /** Rejects excess input before writing it; errors never expose bytes or local paths. */
    transform(
      chunk: Buffer,
      encoding: BufferEncoding,
      callback: TransformCallback,
    ): void {
      count += chunk.length;
      if (count > body.byteLength) {
        callback(new ProxmoxConnectionError(true));
        return;
      }
      callback(null, chunk);
    },
    /** A changed/truncated file cannot be reported as a completed upload. */
    flush(callback: TransformCallback): void {
      if (count !== body.byteLength) {
        callback(new ProxmoxConnectionError(true));
        return;
      }
      callback();
    },
  });
  await pipeline(source, bounded, destination, { signal });
}
