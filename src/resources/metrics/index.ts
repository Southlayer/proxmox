/** Explicit historical metrics reads. @module @southlayer/proxmox/metrics */
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";

/** Native historical data request; no polling, caching or persistence. */
export interface RRDOptions extends ReadOptions {
  /** Historical window; decade is available only for nodes in the pinned source. */ timeframe:
    "hour" | "day" | "week" | "month" | "year" | "decade";
  /** Native consolidation function; defaults to upstream AVERAGE. */ aggregation?:
    "average" | "max";
}
/** One native RRD bucket; absent keys stay absent and null values stay null. */
export type RRDPoint = Readonly<Record<string, number | null>>;
/** Validates finite measurements without inventing zero for gaps or coercing strings. */
function parsePoint(value: unknown): RRDPoint {
  const data = responseObject(value);
  const result: Record<string, number | null> = {};
  for (const [key, measurement] of Object.entries(data)) {
    if (
      measurement !== null &&
      (typeof measurement !== "number" || !Number.isFinite(measurement))
    ) {
      throw new ProxmoxResponseError();
    }
    Object.defineProperty(result, key, {
      value: measurement,
      enumerable: true,
    });
  }
  return Object.freeze(result);
}
/** Reusable native numeric-series boundary, retaining resource-specific semantics and metric keys. */
export class Metrics {
  /** Captures an inert RRD scope; source-specific metric availability remains explicit. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly path: readonly string[],
    private readonly nodeScope = false,
  ) {}
  /** Reads native buckets once; requires the resource's audit privilege. Cancellation stops local waiting only. */
  async rrd(options: RRDOptions): Promise<RRDPoint[]> {
    const parameters = operationParameters(options, {
      timeframe: this.nodeScope
        ? ["hour", "day", "week", "month", "year", "decade"]
        : ["hour", "day", "week", "month", "year"],
      aggregation: ["average", "max"],
    });
    if (typeof parameters.timeframe !== "string") {
      throwValidationError("parameters", "required");
    }
    const aggregation = parameters.aggregation;
    delete parameters.aggregation;
    if (aggregation !== undefined) {
      parameters.cf = aggregation === "max" ? "MAX" : "AVERAGE";
    }
    return responseArray(
      await this.raw.get([...this.path, "rrddata"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters,
      }),
      parsePoint,
    );
  }
}
