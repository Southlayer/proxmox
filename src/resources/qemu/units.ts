import { throwValidationError } from "../../errors.js";

/** Byte factors: native one-letter Proxmox suffixes are binary; explicit GB/MB are decimal. */
const SIZE_FACTORS: Readonly<Record<string, number>> = {
  B: 1,
  K: 1024,
  M: 1024 ** 2,
  G: 1024 ** 3,
  T: 1024 ** 4,
  KiB: 1024,
  MiB: 1024 ** 2,
  GiB: 1024 ** 3,
  TiB: 1024 ** 4,
  KB: 1000,
  MB: 1000 ** 2,
  GB: 1000 ** 3,
  TB: 1000 ** 4,
};
/** Human-readable binary/decimal size; bare numbers are intentionally not accepted for disks. */
export type StorageSize =
  `${number}${"B" | "K" | "M" | "G" | "T" | "KiB" | "MiB" | "GiB" | "TiB" | "KB" | "MB" | "GB" | "TB"}`;
/**
 * Converts a positive size to exact safe integer bytes; rejects signs, exponents and fractional bytes.
 * @param size - Case-sensitive explicit unit, e.g. 32GiB, 32G or 32GB (decimal).
 * @throws {ProxmoxValidationError} When units, precision or range are invalid.
 */
export function storageBytes(size: StorageSize): number {
  if (typeof size !== "string" || size.length > 128) {
    throwValidationError("parameters", "type");
  }
  const match = /^(\d+(?:\.\d+)?)(B|K|M|G|T|KiB|MiB|GiB|TiB|KB|MB|GB|TB)$/.exec(
    size,
  );
  if (!match?.[1] || !match[2]) {
    throwValidationError("parameters", "format");
  }
  const [integer = "0", fraction = ""] = match[1].split(".");
  const divisor = 10n ** BigInt(fraction.length);
  const numerator =
    BigInt(integer + fraction) * BigInt(SIZE_FACTORS[match[2]] ?? 0);
  const bytes = numerator / divisor;
  if (
    numerator % divisor !== 0n ||
    bytes <= 0n ||
    bytes > BigInt(Number.MAX_SAFE_INTEGER)
  ) {
    throwValidationError("parameters", "range");
  }
  return Number(bytes);
}
/** Converts MiB counts without silent rounding or overflow; minimum RAM is validated by the config serializer. */
function validateMib(value: number): number {
  if (!Number.isSafeInteger(value) || value < 0) {
    throwValidationError("parameters", "range");
  }
  return value;
}
/** Native memory conversions return MiB; GiB is binary. Neither helper rounds. */
export const memory = {
  /** Converts an explicit MiB count to native MiB. */
  mib(value: number): number {
    return validateMib(value);
  },
  /** Converts GiB to native MiB; rejects fractional MiB rather than rounding. */
  gib(value: number): number {
    if (typeof value !== "number") {
      throwValidationError("parameters", "type");
    }
    return validateMib(value * 1024);
  },
  /** Converts an explicitly suffixed size to MiB; rejects fractional MiB. */
  size(value: StorageSize): number {
    return validateMib(storageBytes(value) / 1024 ** 2);
  },
};
