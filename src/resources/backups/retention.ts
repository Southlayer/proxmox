import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import type { BackupRetention, BackupPerformance } from "./types.js";

/** Serializes verified native retention fields once; zero is preserved and keep-all conflicts are rejected. */
export function serializeRetention(retention: BackupRetention): string {
  const fields = operationParameters(
    retention,
    {
      keepAll: "boolean",
      keepLast: "integer",
      keepHourly: "integer",
      keepDaily: "integer",
      keepWeekly: "integer",
      keepMonthly: "integer",
      keepYearly: "integer",
    },
    false,
  );
  if (
    Object.keys(fields).length === 0 ||
    (fields.keepAll === true && Object.keys(fields).length !== 1)
  ) {
    throwValidationError("parameters", "format");
  }
  const result: string[] = [];
  for (const [key, value] of Object.entries(fields)) {
    const nativeName = key.replace(
      /[A-Z]/g,
      (character) => `-${character.toLowerCase()}`,
    );
    result.push(
      `${nativeName}=${typeof value === "boolean" ? Number(value) : value}`,
    );
  }
  return result.join(",");
}
/** Serializes only verified performance controls, without a general compound-property framework. */
export function serializeBackupPerformance(
  performance: BackupPerformance,
): string {
  const fields = operationParameters(
    performance,
    { maxWorkers: "integer", pbsEntriesMax: "integer" },
    false,
  );
  if (
    Object.keys(fields).length === 0 ||
    (typeof fields.maxWorkers === "number" &&
      (fields.maxWorkers < 1 || fields.maxWorkers > 256)) ||
    (typeof fields.pbsEntriesMax === "number" && fields.pbsEntriesMax < 1)
  ) {
    throwValidationError("parameters", "range");
  }
  const result: string[] = [];
  if (fields.maxWorkers !== undefined) {
    result.push(`max-workers=${fields.maxWorkers}`);
  }
  if (fields.pbsEntriesMax !== undefined) {
    result.push(`pbs-entries-max=${fields.pbsEntriesMax}`);
  }
  return result.join(",");
}
