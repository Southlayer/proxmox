import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseObject, responseArray } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
/** Legacy HA group policy, rejected natively once groups have migrated to rules. */
export interface HAGroupConfig {
  /** Native nodes with optional numeric priority. */ nodes?: string;
  /** Restrict guests to this group; no eligible node can mean stopped guests. */ restricted?: boolean;
  /** Prevent automatic return to higher-priority nodes. */ nofailback?: boolean;
  /** Description. */ comment?: string;
}
/** Validates a native HA policy identifier without accepting path/query syntax. */
export function validateHAPolicyId(id: string): void {
  if (typeof id !== "string" || !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(id)) {
    throwValidationError("parameters", "format");
  }
}
/** Native legacy group lifecycle; never automatically converts groups to rules. */
export class HAGroups {
  /** Retains inert authenticated access. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists legacy groups; requires Sys.Audit on /. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "ha", "groups"], options),
      responseObject,
    );
  }
  /** Reads native group policy and digest. */
  async info(
    id: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    validateHAPolicyId(id);
    return responseObject(
      await this.raw.get(["cluster", "ha", "groups", id], options),
    );
  }
  /** Creates legacy group policy; requires Sys.Console on /. */
  create(
    id: string,
    config: HAGroupConfig,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateHAPolicyId(id);
    const parameters = groupParameters(config);
    if (!parameters.nodes) {
      throwValidationError("parameters", "required");
    }
    return this.raw.post(["cluster", "ha", "groups"], {
      ...options,
      parameters: { ...parameters, group: id },
    });
  }
  /** Updates group policy with optional native optimistic concurrency. */
  configure(
    id: string,
    config: HAGroupConfig,
    options: ReadOptions & {
      /** Native digest. */
      digest?: string;
    } = {},
  ): Promise<unknown> {
    validateHAPolicyId(id);
    return this.raw.put(["cluster", "ha", "groups", id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...groupParameters(config),
        ...operationParameters(options, { digest: "string" }),
      },
    });
  }
  /** Deletes only the group definition, never guests or storage. */
  delete(id: string, options: ReadOptions = {}): Promise<unknown> {
    validateHAPolicyId(id);
    return this.raw.delete(["cluster", "ha", "groups", id], options);
  }
}
/** Serializes known group fields without inventing placement/convergence semantics. */
function groupParameters(
  config: HAGroupConfig,
): Record<string, string | number | boolean> {
  return operationParameters(
    config,
    {
      nodes: "string",
      restricted: "boolean",
      nofailback: "boolean",
      comment: "string",
    },
    false,
  );
}
