import { applyConfigurationDetailed } from "../declarative/application.js";
import {
  readConfigurationView,
  planningOptions,
} from "../declarative/views.js";
import type { ConfigurationPlanningOptions } from "../declarative/views.js";
import {
  configurationPlan,
  diffConfiguration,
  applyConfigurationPlan,
} from "../declarative/index.js";
import { ConfigurationPlan } from "../declarative/index.js";
import { serializeLXC } from "./configuration.js";
import type { LXCConfig } from "./configuration.js";
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseObject,
  responseArray,
  textField,
  optionalText,
  optionalNumber,
} from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
/** Native configuration with known scalar types and preserved future fields. */
export interface LXCConfiguration extends Readonly<Record<string, unknown>> {
  /** Config SHA-1 digest. */ digest?: string | undefined;
  /** Native configured memory limit in MiB. */ memory?: number | undefined;
  /** Native configured swap in MiB. */ swap?: number | undefined;
  /** Native configured core count. */ cores?: number | undefined;
  /** Native hostname. */ hostname?: string | undefined;
}
/** Native pending-change evidence; values may have endpoint-specific native types. */
export interface LXCPendingChange {
  /** Native option name. */ key: string;
  /** Current native value, if available. */ value?: unknown;
  /** Desired pending value, if available. */ pending?: unknown;
  /** Native pending-delete code (0, 1 or 2). */ delete?: number | undefined;
}
/** Explicit current/desired/pending configuration reads with synchronous pending reversion. */
export class LXCConfigurationResource {
  /** Captures an inert native container path. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly path: readonly string[],
  ) {}
  /** Compares only managed desired native fields, preserving omitted configuration. */
  async diff(config: LXCConfig, options: ConfigurationPlanningOptions = {}) {
    planningOptions(options);
    const desired = serializeLXC(config);
    const remove = [...(options.remove ?? [])];
    diffConfiguration({}, desired, remove);
    const observed = await readConfigurationView(
      (read) => this.current(read),
      (read) => this.get(read),
      (read) => this.pending(read),
      options,
    );
    return diffConfiguration(observed, desired, remove);
  }
  /** Creates a digest-protected plan for an explicit active/desired/pending comparison view. */
  async plan(config: LXCConfig, options: ConfigurationPlanningOptions = {}) {
    planningOptions(options);
    const desired = serializeLXC(config);
    const remove = [...(options.remove ?? [])];
    diffConfiguration({}, desired, remove);
    const observed = await readConfigurationView(
      (read) => this.current(read),
      (read) => this.get(read),
      (read) => this.pending(read),
      options,
    );
    return configurationPlan(
      this.raw,
      JSON.stringify(this.path),
      observed,
      desired,
      remove,
    );
  }
  /** Returns safe native submission/partial-outcome evidence without treating acknowledgements as convergence. */
  applyDetailed(plan: ConfigurationPlan, options: ReadOptions = {}) {
    return applyConfigurationDetailed(plan, () => this.apply(plan, options));
  }
  /** Re-observes managed drift after submission/failure; never retries, restarts or rolls back infrastructure. */
  async reconcile(plan: ConfigurationPlan, options: ReadOptions = {}) {
    if (
      !(plan instanceof ConfigurationPlan) ||
      !plan.belongsTo(this.raw) ||
      plan.identity !== JSON.stringify(this.path)
    ) {
      throwValidationError("parameters", "format");
    }
    return diffConfiguration(
      await this.get(options),
      plan.configuration(),
      plan.remove,
    );
  }
  /** Applies once using native synchronous PUT and digest protection; never restarts or rolls back infrastructure. */
  apply(plan: ConfigurationPlan, options: ReadOptions = {}) {
    return applyConfigurationPlan(
      this.raw,
      JSON.stringify(this.path),
      plan,
      (readOptions) => this.get(readOptions),
      (config, digest, remove, writeOptions) =>
        this.raw.put([...this.path, "config"], {
          ...writeOptions,
          parameters: {
            ...config,
            digest,
            ...(remove.length ? { delete: remove.join(",") } : {}),
          },
        }),
      options,
    );
  }
  /** Reads desired configuration by default, or current with current=true. */
  async get(
    options: ReadOptions & {
      /** Select active values, default false. */ current?: boolean;
    } = {},
  ): Promise<LXCConfiguration> {
    const parameters = operationParameters(options, { current: "boolean" });
    const data = responseObject(
      await this.raw.get([...this.path, "config"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters,
      }),
    );
    return {
      ...data,
      digest: optionalText(data, "digest"),
      memory: optionalNumber(data, "memory"),
      swap: optionalNumber(data, "swap"),
      cores: optionalNumber(data, "cores"),
      hostname: optionalText(data, "hostname"),
    };
  }
  /** Reads active values explicitly; does not imply every desired change is hot-pluggable. */
  current(options: ReadOptions = {}): Promise<LXCConfiguration> {
    return this.get({ ...options, current: true });
  }
  /** Reads pending evidence without inventing restart requirements. */
  async pending(options: ReadOptions = {}): Promise<LXCPendingChange[]> {
    return responseArray(
      await this.raw.get([...this.path, "pending"], options),
      (value) => {
        const data = responseObject(value);
        return {
          key: textField(data, "key"),
          value: data.value,
          pending: data.pending,
          delete: optionalNumber(data, "delete"),
        };
      },
    );
  }
  /** Reverts explicitly named pending fields, with optional optimistic concurrency. */
  revert(
    keys: readonly string[],
    options: ReadOptions & {
      /** Native digest. */
      digest?: string;
    } = {},
  ): Promise<unknown> {
    if (
      !Array.isArray(keys) ||
      !keys.length ||
      keys.some(
        (key) => typeof key !== "string" || !/^[a-z][a-z0-9_]*$/i.test(key),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    return this.raw.put([...this.path, "config"], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...operationParameters(options, { digest: "string" }),
        revert: keys.join(","),
      },
    });
  }
}
