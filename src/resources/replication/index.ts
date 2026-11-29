/** Native storage replication. @module @southlayer/proxmox/replication */
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseArray,
  responseObject,
  validateNodeName,
  validateVmid,
  optionalNumber,
  optionalText,
} from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";

/** Mutable native replication settings; target is fixed after job creation. */
export interface ReplicationConfig {
  /** Native calendar expression; upstream default is every 15 minutes. */ schedule?: string;
  /** Maximum megabytes/second, minimum 1; native schema calls this mbps. */ rate?: number;
  /** Disable execution without deleting configuration. */ disable?: boolean;
  /** Native job description. */ comment?: string;
  /** Skip filesystem freeze; never implies filesystem consistency. */ "skip-freeze-fs"?: boolean;
}
/** Native synchronization evidence; zero timestamps explicitly mean no run/due date. */
export interface ReplicationObservation {
  /** Stable native job identity. */ id: string;
  /** Node serving this observation. */ node: string;
  /** Local Unix milliseconds. */ timestamp: number;
  /** Last successful run start, Unix seconds; zero means none. */ lastSuccessfulStart?:
    number | undefined;
  /** Last attempted run start, Unix seconds; zero means none. */ lastAttemptStart?:
    number | undefined;
  /** Next scheduled start, Unix seconds; zero means none due. */ nextScheduledStart?:
    number | undefined;
  /** Consecutive failed runs, not total lifetime failures. */ consecutiveFailures?:
    number | undefined;
  /** Last run duration in seconds. */ durationSeconds?: number | undefined;
  /** Native current process ID when provided; not a UPID task reference. */ pid?:
    number | undefined;
  /** Native last-failure message, sensitive caller-owned data. */ error?:
    string | undefined;
  /** Original evidence, including native source/target and future fields. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Digest-protected configuration settings. */
export interface ReplicationWriteOptions extends ReadOptions {
  /** Native configuration digest. */ digest?: string;
}
/** Validates the upstream VMID-job-number grammar without accepting arbitrary paths. */
function validateJobId(id: string): void {
  if (typeof id !== "string" || !/^[1-9][0-9]{2,8}-\d{1,9}$/.test(id)) {
    throwValidationError("parameters", "format");
  }
  validateVmid(Number(id.split("-")[0]));
}
/** Validates native settings and preserves zero/false rather than applying truthiness defaults. */
function parameters(
  config: ReplicationConfig,
): Record<string, string | number | boolean> {
  const result = operationParameters(
    config,
    {
      schedule: "string",
      rate: "number",
      disable: "boolean",
      comment: "string",
      "skip-freeze-fs": "boolean",
    },
    false,
  );
  if (typeof result.rate === "number" && result.rate < 1) {
    throwValidationError("parameters", "range");
  }
  return result;
}
/** Cluster replication configuration; no independent scheduler, database or storage engine. */
export class Replication {
  /** Saves shared authenticated access without network activity. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists ACL-visible jobs; requires VM.Audit per guest. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "replication"], options),
      responseObject,
    );
  }
  /** Creates an inert job handle; does not resolve its current source node. */
  get(id: string): ReplicationJob {
    validateJobId(id);
    return new ReplicationJob(this.raw, id);
  }
  /** Creates a native local storage replication job; requires VM.Replicate and compatible volumes. */
  create(
    id: string,
    target: string,
    config: ReplicationConfig = {},
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateJobId(id);
    validateNodeName(target);
    operationParameters(options, {});
    return this.raw.post(["cluster", "replication"], {
      ...options,
      parameters: { ...parameters(config), id, target, type: "local" },
    });
  }
}
/** Explicit configuration and node-scoped observations for one native job. */
export class ReplicationJob {
  /** Validates job identity without remote I/O. @internal */
  constructor(
    private readonly raw: RawApi,
    /** Stable native job identifier. */ readonly id: string,
  ) {
    validateJobId(id);
  }
  /** Reads configuration and digest; requires VM.Audit. */
  async info(options: ReadOptions = {}): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(["cluster", "replication", this.id], options),
    );
  }
  /** Updates native config synchronously; target is immutable and cannot silently be changed. */
  configure(
    config: ReplicationConfig,
    options: ReplicationWriteOptions = {},
  ): Promise<unknown> {
    return this.raw.put(["cluster", "replication", this.id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: {
        ...parameters(config),
        ...operationParameters(options, { digest: "string" }),
      },
    });
  }
  /** Enables native scheduled execution; no immediate synchronization implied. */
  enable(options: ReplicationWriteOptions = {}): Promise<unknown> {
    return this.configure({ disable: false }, options);
  }
  /** Disables scheduled execution without deleting volumes. */
  disable(options: ReplicationWriteOptions = {}): Promise<unknown> {
    return this.configure({ disable: true }, options);
  }
  /** Reads source-node status including native last_sync/error fields; missing remains missing. */
  async status(
    node: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    validateNodeName(node);
    return responseObject(
      await this.raw.get(
        ["nodes", node, "replication", this.id, "status"],
        options,
      ),
    );
  }
  /** Reads typed native synchronization evidence without treating schedule acceptance as completion. */
  async observation(
    node: string,
    options: ReadOptions = {},
  ): Promise<ReplicationObservation> {
    const data = await this.status(node, options);
    return {
      id: this.id,
      node,
      timestamp: Date.now(),
      lastSuccessfulStart: optionalNumber(data, "last_sync"),
      lastAttemptStart: optionalNumber(data, "last_try"),
      nextScheduledStart: optionalNumber(data, "next_sync"),
      consecutiveFailures: optionalNumber(data, "fail_count"),
      durationSeconds: optionalNumber(data, "duration"),
      pid: optionalNumber(data, "pid"),
      error: optionalText(data, "error"),
      raw: structuredClone(data),
    };
  }
  /** Schedules native execution as soon as possible, not a completed sync or an invented UPID. */
  scheduleNow(node: string, options: ReadOptions = {}): Promise<unknown> {
    validateNodeName(node);
    return this.raw.post(
      ["nodes", node, "replication", this.id, "schedule_now"],
      options,
    );
  }
  /** Requests asynchronous native removal. Remote target volumes are preserved unless explicitly selected. */
  delete(
    options: ReadOptions & {
      /** Also remove replicated target volumes; destructive. Default false. */ removeTargetVolumes?: boolean;
    } = {},
  ): Promise<unknown> {
    operationParameters(options, { removeTargetVolumes: "boolean" });
    return this.raw.delete(["cluster", "replication", this.id], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: { keep: options.removeTargetVolumes !== true },
    });
  }
}
