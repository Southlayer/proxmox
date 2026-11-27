import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import { allocationFilename } from "./requests.js";
import type { StorageChecksum } from "./transfer-types.js";
/** Native algorithm digest lengths, in hexadecimal characters. */
const checksumLengths: Readonly<Record<string, number>> = {
  md5: 32,
  sha1: 40,
  sha224: 56,
  sha256: 64,
  sha384: 96,
  sha512: 128,
};
/** Verifies paired checksums before dispatch; never echoes sensitive URL or file input. */
export function checksumParameters(
  value: StorageChecksum,
): Record<string, string> {
  const parameters = operationParameters(
    value,
    { checksum: "string", checksumAlgorithm: Object.keys(checksumLengths) },
    false,
  );
  if (
    parameters.checksum === undefined &&
    parameters.checksumAlgorithm === undefined
  ) {
    return {};
  }
  if (
    typeof parameters.checksum !== "string" ||
    typeof parameters.checksumAlgorithm !== "string" ||
    parameters.checksum.length !==
      checksumLengths[parameters.checksumAlgorithm] ||
    !/^[a-f0-9]+$/i.test(parameters.checksum)
  ) {
    throwValidationError("parameters", "format");
  }
  return {
    "checksum-algorithm": parameters.checksumAlgorithm,
    checksum: parameters.checksum,
  };
}
/** Restricts destination names to verified native extensions without rewriting caller intent. */
export function validateTransferFilename(
  filename: unknown,
  content: unknown,
): void {
  const name = allocationFilename(filename);
  let pattern: RegExp;
  if (content === "iso") {
    pattern = /\.(iso|img)$/i;
  } else if (content === "vztmpl") {
    pattern = /\.tar(?:\.(gz|xz|zst|bz2))?$/i;
  } else if (content === "import") {
    pattern = /\.(ova|qcow2|raw|vmdk)$/;
  } else {
    throwValidationError("parameters", "format");
  }
  if (!pattern.test(name)) {
    throwValidationError("parameters", "format");
  }
}
/** Validates trusted node-side URLs while retaining HTTPS verification at the remote server. */
export function downloadUrl(value: unknown): string {
  if (
    typeof value !== "string" ||
    value.length > 8192 ||
    /[\x00-\x20\x7f\\]/.test(value)
  ) {
    throwValidationError("parameters", "format");
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throwValidationError("parameters", "format");
  }
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.hash
  ) {
    throwValidationError("parameters", "format");
  }
  return value;
}
