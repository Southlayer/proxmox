import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { operationParameters, vmPath } from "../qemu/requests.js";
import type { VmScope } from "../qemu/requests.js";
import {
  optionalBoolean,
  optionalNumber,
  responseObject,
  textField,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { serializeParameters } from "../../core/request.js";

/** Conservative binary read cap: Base64 and JSON fit the default 1 MiB HTTP cap. */
const MAX_FILE_READ_BYTES = 512 * 1024;
/** Native file-write content limit, before form encoding. */
const MAX_WRITE_CONTENT_BYTES = 60 * 1024;
/** Native HTTP form limit, including encoded path and payload. */
const MAX_FORM_BYTES = 64 * 1024;
/** One bounded file read; no streaming or repeated/chunked reads are implicit. */
export interface GuestFileReadOptions extends ReadOptions {
  /** Maximum guest bytes, 1–524288; default 65536. Transport limit still applies. */
  maxBytes?: number;
}
/** Bounded guest file contents with native truncation evidence. */
export interface GuestFileContent<T> {
  /** UTF-8 text or binary bytes, depending on the requested operation. */
  content: T;
  /** Native truncation indication; absence remains undefined. */
  truncated?: boolean | undefined;
  /** Number of decoded bytes returned. */
  bytesRead: number;
}
/** Validates a guest path as data, never as a local SDK-host filename. */
function validateGuestPath(path: string): void {
  if (
    typeof path !== "string" ||
    path.length === 0 ||
    path.length > 4096 ||
    path.includes("\0") ||
    !path.isWellFormed()
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Guest-only file operations; privileged access must not be exposed to untrusted tenants. */
export class GuestFiles {
  /** Retains the existing scope without network activity.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: VmScope) {}
  /** Reads bounded UTF-8 text and native truncation metadata; never reads a local file. */
  async read(
    path: string,
    options: GuestFileReadOptions = {},
  ): Promise<GuestFileContent<string>> {
    const result = await this.readBinary(path, options);
    try {
      return {
        ...result,
        content: new TextDecoder("utf-8", { fatal: true }).decode(
          result.content,
        ),
      };
    } catch {
      throw new ProxmoxResponseError();
    }
  }
  /** Reads binary data using decode=0; rejects malformed Base64 instead of losing bytes. */
  async readBinary(
    path: string,
    options: GuestFileReadOptions = {},
  ): Promise<GuestFileContent<Uint8Array>> {
    validateGuestPath(path);
    operationParameters(options, { maxBytes: "integer" });
    const count = options.maxBytes ?? 65536;
    if (
      !Number.isSafeInteger(count) ||
      count < 1 ||
      count > MAX_FILE_READ_BYTES
    ) {
      throwValidationError("parameters", "range");
    }
    const data = responseObject(
      await this.scope.raw.get(vmPath(this.scope, "agent", "file-read"), {
        ...(options.signal === undefined ? {} : { signal: options.signal }),
        parameters: { file: path, count, decode: false },
      }),
    );
    const content = textField(data, "content");
    if (content.length > Math.ceil(count / 3) * 4) {
      throw new ProxmoxResponseError();
    }
    const bytes = Buffer.from(content, "base64");
    const nativeCount = optionalNumber(data, "bytes-read");
    if (
      bytes.toString("base64") !== content ||
      bytes.length > count ||
      (nativeCount !== undefined && nativeCount !== bytes.length)
    ) {
      throw new ProxmoxResponseError();
    }
    return {
      content: bytes,
      bytesRead: bytes.length,
      truncated: optionalBoolean(data, "truncated"),
    };
  }
  /** Explicitly overwrites/truncates a guest file with UTF-8 text; never retries writes. */
  async write(
    path: string,
    content: string,
    options: ReadOptions = {},
  ): Promise<void> {
    if (
      typeof content !== "string" ||
      !content.isWellFormed() ||
      Buffer.byteLength(content) > MAX_WRITE_CONTENT_BYTES
    ) {
      throwValidationError("parameters", "range");
    }
    await this.writeBinary(path, Buffer.from(content, "utf8"), options);
  }
  /**
   * Explicitly overwrites a guest file with bytes; no append/streaming/host I/O.
   * @param path - Guest path, including Windows paths where supported by the agent.
   * @param content - Bounded bytes; Base64/form overhead can lower the usable limit.
   * @param options - Local cancellation; cancellation does not roll back remote writes.
   * @throws {ProxmoxError} Includes unknown outcome after ambiguous submitted writes.
   */
  async writeBinary(
    path: string,
    content: Uint8Array,
    options: ReadOptions = {},
  ): Promise<void> {
    validateGuestPath(path);
    operationParameters(options, {});
    if (
      !(content instanceof Uint8Array) ||
      content.byteLength > (MAX_WRITE_CONTENT_BYTES * 3) / 4
    ) {
      throwValidationError("parameters", "range");
    }
    const parameters = {
      file: path,
      content: Buffer.from(content).toString("base64"),
      encode: false,
    };
    if (
      Buffer.byteLength(serializeParameters({ method: "POST", parameters })) >
      MAX_FORM_BYTES
    ) {
      throwValidationError("parameters", "range");
    }
    const result = await this.scope.raw.post(
      vmPath(this.scope, "agent", "file-write"),
      { ...options, parameters },
    );
    if (result !== null) {
      throw new ProxmoxResponseError(true);
    }
  }
}
