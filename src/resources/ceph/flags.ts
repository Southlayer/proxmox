import { operationParameters, taskResponse } from "../qemu/requests.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalBoolean,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import type { CephScope } from "./requests.js";

/** Verified native OSD-map flags. Setting these can suppress availability, recovery, scrubbing or autoscaling. */
export type CephFlagName =
  | "pause"
  | "noup"
  | "nodown"
  | "noout"
  | "noin"
  | "nobackfill"
  | "norebalance"
  | "norecover"
  | "noscrub"
  | "nodeep-scrub"
  | "notieragent"
  | "noautoscale";
/** Explicit partial native flag changes; omission preserves existing remote state. */
export type CephFlagChanges = Partial<Record<CephFlagName, boolean>>;
/** Native OSD flag state/description, not a health or maintenance lease. */
export interface CephFlagInfo {
  /** Native flag identifier, including future reported names. */ name: string;
  /** Source-reported operational consequences. */ description: string;
  /** Native current boolean state. */ value: boolean;
  /** Complete native evidence. */ raw: Readonly<Record<string, unknown>>;
}
/** Fixed pinned flag names for local request validation, never an automatic desired-state policy. */
const flagNames: readonly CephFlagName[] = [
  "pause",
  "noup",
  "nodown",
  "noout",
  "noin",
  "nobackfill",
  "norebalance",
  "norecover",
  "noscrub",
  "nodeep-scrub",
  "notieragent",
  "noautoscale",
];
/** Rejects unverified flag names without permitting path injection. */
function validateFlag(name: CephFlagName): void {
  if (!flagNames.includes(name)) {
    throwValidationError("parameters", "format");
  }
}
/** Requires a native boolean without JavaScript truthiness or fabricated missing state. */
function flagValue(value: unknown): boolean {
  const flag = optionalBoolean({ value }, "value");
  if (flag === undefined) {
    throw new ProxmoxResponseError();
  }
  return flag;
}
/** Explicit cluster-scoped flags through verified /cluster/ceph endpoints; no hidden suppression/restoration. */
export class CephFlags {
  /** Retains existing authenticated client state without reading or changing flags.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: CephScope) {}
  /** Lists native flag states/descriptions; requires Sys.Audit on /. */
  async list(options: ReadOptions = {}): Promise<CephFlagInfo[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(["cluster", "ceph", "flags"], options),
      (value) => {
        const data = responseObject(value);
        return {
          name: textField(data, "name"),
          description: textField(data, "description"),
          value: flagValue(data.value),
          raw: { ...data },
        };
      },
    );
  }
  /** Reads one explicit native flag; no automatic lease or cluster readiness conclusion. */
  async status(
    name: CephFlagName,
    options: ReadOptions = {},
  ): Promise<boolean> {
    validateFlag(name);
    operationParameters(options, {});
    return flagValue(
      await this.scope.raw.get(["cluster", "ceph", "flags", name], options),
    );
  }
  /** Explicitly sets/clears one flag synchronously; can suppress recovery, I/O, scrubbing or autoscaling.
   * @returns Native acknowledgement, not a fabricated task or automatic future restoration.
   */
  async set(
    name: CephFlagName,
    value: boolean,
    options: ReadOptions = {},
  ): Promise<void> {
    validateFlag(name);
    operationParameters(options, {});
    const parameters = operationParameters(
      { value },
      { value: "boolean" },
      false,
    );
    if (parameters.value === undefined) {
      throwValidationError("parameters", "required");
    }
    const result = await this.scope.raw.put(
      ["cluster", "ceph", "flags", name],
      { parameters, ...options },
    );
    if (result !== null) {
      throw new ProxmoxResponseError(true);
    }
  }
  /** Explicitly changes only supplied flags through the native bulk worker, returning its UPID.
   * Native batch changes are not an atomic transaction; partial failures require reconciliation.
   */
  async update(
    changes: CephFlagChanges,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    operationParameters(options, {});
    const rules = Object.fromEntries(
      flagNames.map((name) => [name, "boolean" as const]),
    );
    const parameters = operationParameters(changes, rules, false);
    if (Object.keys(parameters).length === 0) {
      throwValidationError("parameters", "required");
    }
    return taskResponse(
      this.scope,
      await this.scope.raw.put(["cluster", "ceph", "flags"], {
        parameters,
        ...options,
      }),
    );
  }
}
