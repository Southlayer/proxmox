import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseObject, responseArray } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import { validateHAPolicyId } from "./groups.js";
import type { HAWriteOptions } from "./index.js";
/** Common native affinity policy. */
export interface HARuleBase {
  /** Native comma-separated HA resource IDs. */ resources: string;
  /** Disable this rule. */ disable?: boolean;
  /** Description. */ comment?: string;
}
/** Verified native node/resource affinity definitions. */
export type HARule = HARuleBase &
  (
    | {
        /** Node affinity policy. */ type: "node-affinity";
        /** Native nodes with optional priorities. */ nodes: string;
        /** Prefer or avoid selected nodes. */ affinity?:
          "positive" | "negative";
        /** Restrict placement; can stop resources if no eligible nodes remain. */ strict?: boolean;
      }
    | {
        /** Resource affinity policy. */ type: "resource-affinity";
        /** Keep resources together or apart. */ affinity:
          "positive" | "negative";
      }
  );
/** Native HA rules; deliberately separate from deprecated HA groups. */
export class HARules {
  /** Reads a native affinity rule and its feasibility evidence/digest. */
  async info(
    id: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    validateHAPolicyId(id);
    return responseObject(
      await this.raw.get(["cluster", "ha", "rules", id], options),
    );
  }
  /** Updates native rule fields; disable=false removes the stored disable key to match native update semantics. */
  configure(
    id: string,
    config: {
      /** Native comma-separated HA IDs. */ resources?: string;
      /** Native node/priority list for node-affinity rules. */ nodes?: string;
      /** Positive or negative affinity. */ affinity?: "positive" | "negative";
      /** Strict node placement. */ strict?: boolean;
      /** Disable/enable native policy. */ disable?: boolean;
      /** Description. */ comment?: string;
    },
    options: HAWriteOptions = {},
  ): Promise<unknown> {
    validateHAPolicyId(id);
    const parameters = operationParameters(
      config,
      {
        resources: "string",
        nodes: "string",
        affinity: ["positive", "negative"],
        strict: "boolean",
        disable: "boolean",
        comment: "string",
      },
      false,
    );
    if (parameters.disable === false) {
      delete parameters.disable;
      parameters.delete = "disable";
    }
    return this.raw.put(["cluster", "ha", "rules", id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...parameters,
        ...operationParameters(options, { digest: "string" }),
      },
    });
  }
  /** Deletes a native rule without deleting or migrating its resources automatically in the SDK. */
  delete(id: string, options: ReadOptions = {}): Promise<unknown> {
    validateHAPolicyId(id);
    return this.raw.delete(["cluster", "ha", "rules", id], options);
  }

  /** Stores shared access without evaluating cluster policies. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists rules; native server rejects use until legacy groups are migrated. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "ha", "rules"], options),
      responseObject,
    );
  }
  /** Creates affinity policy explicitly; requires Sys.Console on /. */
  create(
    rule: string,
    config: HARule,
    options: ReadOptions = {},
  ): Promise<unknown> {
    if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(rule)) {
      throwValidationError("parameters", "format");
    }
    const parameters = operationParameters(
      config,
      {
        type: ["node-affinity", "resource-affinity"],
        resources: "string",
        nodes: "string",
        affinity: ["positive", "negative"],
        strict: "boolean",
        disable: "boolean",
        comment: "string",
      },
      false,
    );
    if (
      !parameters.resources ||
      (parameters.type === "node-affinity" && !parameters.nodes) ||
      (parameters.type === "resource-affinity" &&
        (!parameters.affinity ||
          parameters.nodes !== undefined ||
          parameters.strict !== undefined))
    ) {
      throwValidationError("parameters", "required");
    }
    return this.raw.post(["cluster", "ha", "rules"], {
      ...options,
      parameters: { ...parameters, rule },
    });
  }
}
