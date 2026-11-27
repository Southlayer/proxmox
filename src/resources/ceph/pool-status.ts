import {
  responseObject,
  textField,
  numberField,
  optionalText,
  optionalNumber,
} from "../../shared/data.js";
import { ProxmoxResponseError } from "../../errors.js";
import type { CephPoolInfo } from "./pool-types.js";
/** Reads optional native numbers, including decimal integer strings used by Ceph-derived status fields.
 * Native null is unavailable evidence. Raw always retains the original wire representation.
 */
function optionalPoolNumber(
  data: Record<string, unknown>,
  field: string,
): number | undefined {
  const value = data[field];
  if (value === null || value === undefined) {
    return undefined;
  }
  if (typeof value === "string" && /^\d+$/.test(value)) {
    const number = Number(value);
    if (!Number.isSafeInteger(number)) {
      throw new ProxmoxResponseError();
    }
    return number;
  }
  return optionalNumber(data, field);
}
/** Parses separately verified list/status identity names and preserves native statistics without guessing units. */
export function parsePoolInfo(value: unknown, list: boolean): CephPoolInfo {
  const data = responseObject(value);
  const usedRatio = optionalPoolNumber(data, "percent_used");
  if (usedRatio !== undefined && (usedRatio < 0 || usedRatio > 1)) {
    throw new ProxmoxResponseError();
  }
  return {
    name: textField(data, list ? "pool_name" : "name"),
    id: numberField(data, list ? "pool" : "id"),
    type: optionalText(data, "type"),
    size: optionalPoolNumber(data, "size"),
    minSize: optionalPoolNumber(data, "min_size"),
    pgNum: optionalPoolNumber(data, "pg_num"),
    pgNumMin: optionalPoolNumber(data, "pg_num_min"),
    pgAutoscaleMode: optionalText(data, "pg_autoscale_mode"),
    crushRule: optionalPoolNumber(data, "crush_rule"),
    crushRuleName: optionalText(data, "crush_rule_name"),
    usedBytes: optionalPoolNumber(data, "bytes_used"),
    usedRatio,
    percentUsed: usedRatio === undefined ? undefined : usedRatio * 100,
    targetBytes: optionalPoolNumber(data, "target_size"),
    raw: { ...data },
  };
}
