import { openSync, fstatSync, readSync, closeSync, constants } from "node:fs";
import { throwValidationError } from "../../errors.js";
import { MAX_CLOUD_INIT_BYTES } from "./native.js";

/**
 * Performs an explicit synchronous bounded regular-file read of trusted application paths.
 * No URLs, symlinks (on platforms with O_NOFOLLOW), scripts or YAML are evaluated.
 * @throws {ProxmoxValidationError} Sanitized on file/encoding/size errors, without leaking local paths.
 */
export function readCloudInitFile(path: string): string {
  if (
    typeof path !== "string" ||
    path.length === 0 ||
    path.length > 4096 ||
    path.includes("\0") ||
    /^\w+:\/\//.test(path)
  ) {
    throwValidationError("parameters", "format");
  }
  let descriptor: number | undefined;
  try {
    descriptor = openSync(
      path,
      constants.O_RDONLY |
        (constants.O_NOFOLLOW ?? 0) |
        (constants.O_NONBLOCK ?? 0),
    );
    const info = fstatSync(descriptor);
    if (!info.isFile() || info.size > MAX_CLOUD_INIT_BYTES) {
      throwValidationError("parameters", "range");
    }
    const buffer = Buffer.alloc(MAX_CLOUD_INIT_BYTES + 1);
    let length = 0;
    while (length < buffer.length) {
      const bytes = readSync(
        descriptor,
        buffer,
        length,
        buffer.length - length,
        null,
      );
      if (bytes === 0) {
        break;
      }
      length += bytes;
    }
    if (length > MAX_CLOUD_INIT_BYTES) {
      throwValidationError("parameters", "range");
    }
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
      buffer.subarray(0, length),
    );
  } catch {
    return throwValidationError("parameters", "format");
  } finally {
    if (descriptor !== undefined) {
      closeSync(descriptor);
    }
  }
}
