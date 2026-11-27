import { ProxmoxResponseError } from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import { sdnPath, writeNetwork, validateSDNLockToken } from "./requests.js";
import type { NetworkScope } from "./requests.js";
import type { ReadOptions } from "../../shared/data.js";

/** Explicit native lock-aware mutation settings; this token is not an API authentication credential. */
export interface SDNMutationOptions extends ReadOptions {
  /** Opaque native SDN concurrency token. Keep it out of application logs. */
  lockToken?: string;
}
/** Explicit shared configuration apply/rollback controls. */
export interface SDNApplyOptions extends SDNMutationOptions {
  /** Native default true when a lock token is supplied; false retains the lock after the operation. */
  releaseLock?: boolean;
}
/** Validates lock-aware controls and maps SDK names to verified native parameter names. */
export function sdnLockParameters(
  options: SDNApplyOptions,
): Record<string, string | number | boolean> {
  const fields = operationParameters(options, {
    lockToken: "string",
    releaseLock: "boolean",
  });
  const parameters: Record<string, string | number | boolean> = {};
  if (fields.lockToken !== undefined) {
    validateSDNLockToken(fields.lockToken);
    parameters["lock-token"] = fields.lockToken;
  }
  if (fields.releaseLock !== undefined) {
    parameters["release-lock"] = fields.releaseLock;
  }
  return parameters;
}
/** Redacted serialization metadata; deliberately excludes the native token. */
export interface SDNLockReference {
  /** Fixed resource kind, not native ownership evidence. */
  type: "sdn-lock";
}
/** Native persisted global SDN lock, not a lease, isolated transaction or ownership guarantee. */
export class SDNLock {
  readonly #token: string;
  /** Validates a returned/restored token locally; no remote acquisition or renewal occurs.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: NetworkScope,
    token: string,
  ) {
    validateSDNLockToken(token);
    this.#token = token;
  }
  /** Explicitly exposes the native control token for lock-aware mutations; do not log it. */
  get token(): string {
    return this.#token;
  }
  /** Returns only redacted lock metadata during JSON serialization. */
  toJSON(): SDNLockReference {
    return { type: "sdn-lock" };
  }
  /** Explicitly releases the native lock. DELETE uses the native query parameter contract, not a fabricated body. */
  async release(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    await writeNetwork(
      this.scope,
      "delete",
      sdnPath("lock"),
      { "lock-token": this.#token },
      options,
    );
  }
}
/** Acquires the native persisted SDN lock once; ambiguous failures require operator reconciliation. */
export async function acquireSDNLock(
  scope: NetworkScope,
  options: ReadOptions & {
    /** Explicit consent to lock existing shared pending changes. */ allowPending?: boolean;
  },
): Promise<SDNLock> {
  const fields = operationParameters(options, { allowPending: "boolean" });
  const value = await scope.raw.post(sdnPath("lock"), {
    ...(options.signal === undefined ? {} : { signal: options.signal }),
    parameters:
      fields.allowPending === undefined
        ? {}
        : { "allow-pending": fields.allowPending },
  });
  try {
    validateSDNLockToken(value);
    return new SDNLock(scope, value);
  } catch {
    throw new ProxmoxResponseError(true);
  }
}
