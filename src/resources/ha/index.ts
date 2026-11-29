/** Native HA orchestration requests. @module @southlayer/proxmox/ha */
import { HARules } from "./rules.js";
import { HAGroups } from "./groups.js";
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseArray,
  responseObject,
  validateNodeName,
  validateVmid,
} from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";

/** Requested native state, distinct from current CRM service state. */
export type HAState =
  "started" | "stopped" | "enabled" | "disabled" | "ignored";
/** Native HA resource policy. Defaults and constraints are enforced by Proxmox. */
export interface HAConfig {
  /** Desired service state; does not prove convergence. */ state?: HAState;
  /** Legacy group, unavailable after migration to HA rules. */ group?: string;
  /** Automatically return to higher priority node. */ failback?: boolean;
  /** Permit native automatic rebalancing. */ "auto-rebalance"?: boolean;
  /** Maximum local start retries. */ max_restart?: number;
  /** Maximum relocation attempts. */ max_relocate?: number;
  /** Human-readable description. */ comment?: string;
}
/** Native concurrency protection for updates. */
export interface HAWriteOptions extends ReadOptions {
  /** Native config digest. */ digest?: string;
}
/** Validates explicit VM/CT identity without guessing the resource type. */
function validateSid(sid: string): void {
  if (typeof sid !== "string" || !/^(vm|ct):[1-9]\d{2,8}$/.test(sid)) {
    throwValidationError("parameters", "format");
  }
  validateVmid(Number(sid.split(":")[1]));
}
/** Serializes native HA resource policy without dropping false or zero. */
function resourceParameters(
  config: HAConfig,
): Record<string, string | number | boolean> {
  return operationParameters(
    config,
    {
      state: ["started", "stopped", "enabled", "disabled", "ignored"],
      group: "string",
      failback: "boolean",
      "auto-rebalance": "boolean",
      max_restart: "integer",
      max_relocate: "integer",
      comment: "string",
    },
    false,
  );
}
/** Native cluster HA facade; Proxmox owns placement, recovery and scheduling. */
export class HA {
  /** Legacy native groups; no implicit migration to rules. */ readonly groups: HAGroups;
  /** Inert native resource collection. */ readonly resources: HAResources;
  /** Inert native affinity-rule collection; version/backend prerequisites apply. */ readonly rules: HARules;
  /** Creates shared-resource access without remote discovery. @internal */
  constructor(private readonly raw: RawApi) {
    this.groups = new HAGroups(raw);
    this.resources = new HAResources(raw);
    this.rules = new HARules(raw);
  }
  /** Reads quorum/master/LRM/service evidence; requires Sys.Audit on /. */
  async status(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "ha", "status", "current"], options),
      responseObject,
    );
  }
  /** Requests node maintenance explicitly; acknowledgement is not evacuation completion. Requires Sys.Modify on /. */
  maintenance(
    node: string,
    enabled: boolean,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateNodeName(node);
    operationParameters({ enabled }, { enabled: "boolean" }, false);
    return this.raw.put(["nodes", node, "maintenance"], {
      ...options,
      parameters: { "maintenance-mode": enabled ? "enable" : "disable" },
    });
  }
}
/** HA registrations; reads require Sys.Audit and mutations Sys.Console on /. */
export class HAResources {
  /** Retains authenticated access without I/O. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists configured HA resources, including desired policy rather than completed failover. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "ha", "resources"], options),
      responseObject,
    );
  }
  /** Creates a resource handle; vm and ct types remain explicit. */
  get(sid: string): HAResource {
    validateSid(sid);
    return new HAResource(this.raw, sid);
  }
  /** Registers a guest with Proxmox HA; default native desired state can start the guest. */
  create(
    sid: string,
    config: HAConfig,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateSid(sid);
    return this.raw.post(["cluster", "ha", "resources"], {
      ...options,
      parameters: { ...resourceParameters(config), sid },
    });
  }
}
/** One native HA registration, independent of a node-scoped guest handle. */
export class HAResource {
  /** Creates an inert registration handle. @internal */
  constructor(
    private readonly raw: RawApi,
    /** Explicit vm:VMID or ct:VMID. */ readonly sid: string,
  ) {
    validateSid(sid);
  }
  /** Reads desired resource policy and config digest. */
  async info(options: ReadOptions = {}): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(["cluster", "ha", "resources", this.sid], options),
    );
  }
  /** Updates native desired state; no SDK failover loop or convergence guarantee. */
  configure(config: HAConfig, options: HAWriteOptions = {}): Promise<unknown> {
    return this.raw.put(["cluster", "ha", "resources", this.sid], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...resourceParameters(config),
        ...operationParameters(options, { digest: "string" }),
      },
    });
  }
  /** Removes HA registration only; does not delete the guest. */
  delete(options: ReadOptions = {}): Promise<unknown> {
    return this.raw.delete(["cluster", "ha", "resources", this.sid], options);
  }
  /** Requests native online migration; returns native acknowledgement, not a task or completed relocation. */
  migrate(node: string, options: ReadOptions = {}): Promise<unknown> {
    validateNodeName(node);
    return this.raw.post(["cluster", "ha", "resources", this.sid, "migrate"], {
      ...options,
      parameters: { node },
    });
  }
  /** Requests stop-and-start relocation; native affinity can affect other resources. */
  relocate(node: string, options: ReadOptions = {}): Promise<unknown> {
    validateNodeName(node);
    return this.raw.post(["cluster", "ha", "resources", this.sid, "relocate"], {
      ...options,
      parameters: { node },
    });
  }
}
export { HAGroups } from "./groups.js";
export type { HAGroupConfig } from "./groups.js";

export { HARules } from "./rules.js";
export type { HARule, HARuleBase } from "./rules.js";
