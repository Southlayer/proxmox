/** Native resource pool management. @module @southlayer/proxmox/pools */
import { requireRecord } from "../../core/validation.js";

import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseArray,
  responseObject,
  validateVmid,
} from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError, ProxmoxResponseError } from "../../errors.js";
/** Native membership update; guest IDs include QEMU and LXC. */
export interface PoolUpdate {
  /** Pool description. */ comment?: string;
  /** Explicit guest IDs to add/remove. */ vms?: readonly number[];
  /** Explicit storage IDs to add/remove. */ storage?: readonly string[];
  /** Explicit native VNet resource permissions. */ network?: readonly string[];
  /** Remove supplied members instead of adding them. */ delete?: boolean;
  /** Explicitly move guests from another pool; default false. */ allowMove?: boolean;
}
/** Inert collection of native ACL-controlled pools. */
export class Pools {
  /** Shares the authenticated client transport without listing pools. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists pools visible through Pool.Audit. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["pools"], options),
      responseObject,
    );
  }
  /** Creates a handle without checking existence; supports up to three native nesting levels. */
  get(id: string): Pool {
    validatePool(id);
    return new Pool(this.raw, id);
  }
  /** Explicitly creates native pool configuration; requires Pool.Allocate. */
  create(
    id: string,
    comment?: string,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validatePool(id);
    return this.raw.post(["pools"], {
      ...options,
      parameters: {
        poolid: id,
        ...operationParameters(
          comment === undefined ? {} : { comment },
          { comment: "string" },
          false,
        ),
      },
    });
  }
}
/** Native resource group; pool membership does not constitute tenant isolation. */
export class Pool {
  /** Retains a validated native pool identity. @internal */
  constructor(
    private readonly raw: RawApi,
    /** Native validated pool identity. */
    readonly id: string,
  ) {
    validatePool(id);
  }
  /** Returns explicit membership helpers without I/O. */
  get members() {
    return {
      /** Reads native guest/storage/network membership observations. */ list: async (
        options: ReadOptions = {},
      ): Promise<Record<string, unknown>[]> => {
        const data = await this.info(options);
        return responseArray(data.members, responseObject);
      },
    };
  }
  /** Reads the modern collection query endpoint; deprecated path endpoints cannot address nested pools. */
  async info(options: ReadOptions = {}): Promise<Record<string, unknown>> {
    const rows = responseArray(
      await this.raw.get(["pools"], {
        ...options,
        parameters: { poolid: this.id },
      }),
      responseObject,
    );
    const data = rows[0];
    if (rows.length !== 1 || !data || data.poolid !== this.id) {
      throw new ProxmoxResponseError();
    }
    return data;
  }
  /** Adds/removes only explicitly supplied memberships; server enforces guest/storage permissions. */
  configure(config: PoolUpdate, options: ReadOptions = {}): Promise<unknown> {
    requireRecord(config, "parameters");
    const { vms, storage, network, allowMove, ...scalars } = config;
    const parameters = operationParameters(
      scalars,
      { comment: "string", delete: "boolean" },
      false,
    );
    if (vms !== undefined) {
      if (!Array.isArray(vms) || !vms.length) {
        throwValidationError("parameters", "format");
      }
      for (const vmid of vms) {
        validateVmid(vmid);
      }
      parameters.vms = vms.join(",");
    }
    if (storage !== undefined) {
      parameters.storage = stringList(storage, /^[a-zA-Z][a-zA-Z0-9_-]*$/);
    }
    if (network !== undefined) {
      parameters.network = stringList(
        network,
        /^vnet\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+(?:\/(?:\*|[0-9]+))?$/,
      );
    }
    if (allowMove !== undefined) {
      if (typeof allowMove !== "boolean") {
        throwValidationError("parameters", "type");
      }
      parameters["allow-move"] = allowMove;
    }
    return this.raw.put(["pools"], {
      ...options,
      parameters: { ...parameters, poolid: this.id },
    });
  }
  /** Removes native pool configuration only; does not delete member resources. */
  delete(options: ReadOptions = {}): Promise<unknown> {
    return this.raw.delete(["pools"], {
      ...options,
      parameters: { poolid: this.id },
    });
  }
}
/** Validates the pinned access-control native pool grammar. */
function validatePool(id: string): void {
  if (
    typeof id !== "string" ||
    !/^[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+){0,2}$/.test(id)
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Serializes explicit member identifiers without allowing delimiter injection. */
function stringList(values: unknown, pattern: RegExp): string {
  if (
    !Array.isArray(values) ||
    !values.length ||
    values.some((value) => typeof value !== "string" || !pattern.test(value))
  ) {
    throwValidationError("parameters", "format");
  }
  return [...new Set(values)].join(",");
}
