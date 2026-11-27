import { open } from "node:fs/promises";
import type { FileHandle } from "node:fs/promises";
import { Readable } from "node:stream";
import { randomUUID } from "node:crypto";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import type { ReadOptions } from "../../shared/data.js";
import type { RequestBody } from "../../core/body-types.js";
import {
  ProxmoxCancellationError,
  ProxmoxClosedError,
  throwValidationError,
} from "../../errors.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { StorageScope } from "./requests.js";
import { storagePath } from "./requests.js";
import type { StorageUpload } from "./transfer-types.js";
import {
  checksumParameters,
  validateTransferFilename,
} from "./transfer-validation.js";

/** Default total input limit, sixteen binary GiB; memory usage remains bounded independently. */
const DEFAULT_UPLOAD_BYTES = 16 * 1024 ** 3;
/** File stream buffer size in bytes, independent of file size. */
const UPLOAD_BUFFER_BYTES = 64 * 1024;
/** Opens only an explicit trusted file and suppresses native exceptions containing host paths. */
async function openUploadFile(path: string): Promise<FileHandle> {
  try {
    return await open(path, "r");
  } catch {
    throwValidationError("parameters", "format");
  }
}
/** Serializes native required field ordering, followed by the final filename part. */
function multipartPrefix(
  boundary: string,
  filename: string,
  fields: Readonly<Record<string, string>>,
): Buffer {
  let prefix = "";
  for (const [name, value] of Object.entries(fields)) {
    prefix += `--${boundary}\r\nContent-Disposition: form-data; name="${name}"\r\n\r\n${value}\r\n`;
  }
  prefix += `--${boundary}\r\nContent-Disposition: form-data; name="filename"; filename="${filename}"\r\nContent-Type: application/octet-stream\r\n\r\n`;
  return Buffer.from(prefix);
}
/** Streams framing and file data in order; no ISO-sized buffer or local interpretation exists. */
async function* multipartChunks(
  file: FileHandle,
  prefix: Buffer,
  suffix: Buffer,
): AsyncGenerator<Buffer> {
  yield prefix;
  const stream = file.createReadStream({
    autoClose: false,
    highWaterMark: UPLOAD_BUFFER_BYTES,
  });
  try {
    for await (const chunk of stream) {
      yield chunk;
    }
  } finally {
    stream.destroy();
  }
  yield suffix;
}
/** Creates a one-shot stream factory after checking file type and total size on the opened descriptor. */
async function uploadBody(
  file: FileHandle,
  config: StorageUpload,
): Promise<RequestBody> {
  const maximum = config.maxBytes ?? DEFAULT_UPLOAD_BYTES;
  if (!Number.isSafeInteger(maximum) || maximum < 1) {
    throwValidationError("parameters", "range");
  }
  const stat = await file.stat();
  if (!stat.isFile() || stat.size < 1 || stat.size > maximum) {
    throwValidationError("parameters", "range");
  }
  const boundary = `pvekit-${randomUUID()}`;
  const checksum = checksumParameters({
    checksum: config.checksum,
    checksumAlgorithm: config.checksumAlgorithm,
  });
  const prefix = multipartPrefix(boundary, config.filename, {
    content: config.content,
    ...checksum,
  });
  const suffix = Buffer.from(`\r\n--${boundary}--\r\n`);
  let opened = false;
  return {
    byteLength: prefix.length + stat.size + suffix.length,
    contentType: `multipart/form-data; boundary=${boundary}`,
    /** Opens at most one stream; writes and partial uploads must never be retried automatically. */
    createStream(): Readable {
      if (opened) {
        throwValidationError("request", "format");
      }
      opened = true;
      return Readable.from(multipartChunks(file, prefix, suffix), {
        objectMode: false,
        highWaterMark: UPLOAD_BUFFER_BYTES,
      });
    },
  };
}
/** Validates destination framing, checksums and trusted path input without performing local or remote I/O. */
function validateUploadConfiguration(config: StorageUpload): void {
  operationParameters(
    config,
    {
      path: "string",
      overwrite: "boolean",
      filename: "string",
      content: ["iso", "vztmpl", "import"],
      maxBytes: "integer",
      checksum: "string",
      checksumAlgorithm: [
        "md5",
        "sha1",
        "sha224",
        "sha256",
        "sha384",
        "sha512",
      ],
    },
    false,
  );
  if (config.overwrite !== true) {
    throwValidationError("parameters", "required");
  }
  validateTransferFilename(config.filename, config.content);
  checksumParameters({
    checksum: config.checksum,
    checksumAlgorithm: config.checksumAlgorithm,
  });
  if (
    typeof config.path !== "string" ||
    !config.path ||
    /[\x00-\x1f\x7f]/.test(config.path)
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Explicitly streams a trusted local file through the existing authenticated transport.
 * @returns Remote upload task after request acceptance; not an integrity certification.
 * @throws {ProxmoxError} No retries. File changes during transfer may leave an unknown remote outcome.
 */
export async function uploadStorageContent(
  scope: StorageScope,
  config: StorageUpload,
  options: ReadOptions,
): Promise<ProxmoxTask> {
  operationParameters(options, {});
  const read = { ...options };
  const settings = { ...config };
  validateUploadConfiguration(settings);
  if (scope.tasks().closeSignal.aborted) {
    throw new ProxmoxClosedError();
  }
  if (read.signal?.aborted) {
    throw new ProxmoxCancellationError();
  }
  const file = await openUploadFile(settings.path);
  try {
    const body = await uploadBody(file, settings);
    return taskResponse(
      scope,
      await scope.raw.post(storagePath(scope, "upload"), { body, ...read }),
    );
  } finally {
    await file.close();
  }
}
