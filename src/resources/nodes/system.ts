import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseObject,
  responseArray,
  textField,
  numberField,
  validateNodeName,
} from "../../shared/data.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
import { isIP } from "node:net";
/** Native host DNS settings. */
export interface NodeDNSConfig {
  /** Required resolver search domain. */ search: string;
  /** First resolver IP. */ dns1?: string;
  /** Second resolver IP. */ dns2?: string;
  /** Third resolver IP. */ dns3?: string;
}
/** Native host time observation, not a system-clock mutation interface. */
export interface NodeTime {
  /** IANA timezone reported by PVE. */ timezone: string;
  /** Unix seconds UTC. */ time: number;
  /** Native localtime wall representation in seconds; not an independent UTC instant. */ localtime: number;
}
/** Bounded native text-log request. */
export interface NodeLogOptions extends ReadOptions {
  /** Start offset; default native zero. */ start?: number;
  /** Maximum lines, default 100; SDK range 1–10000. */ limit?: number;
  /** Native date-time lower bound. */ since?: string;
  /** Native date-time upper bound. */ until?: string;
  /** Native service ID filter. */ service?: string;
}
/** Native journal request; returns finite JSON arrays, never continuous follow mode. */
export interface NodeJournalOptions extends ReadOptions {
  /** Unix-second lower bound. */ since?: number;
  /** Unix-second upper bound. */ until?: number;
  /** Native journal cursor; mutually exclusive with since. */ startcursor?: string;
  /** Native journal cursor; mutually exclusive with until. */ endcursor?: string;
  /** Tail count, default 100, SDK cap 10000; incompatible with ranges. */ lastentries?: number;
  /** Native structured entries rather than rendered text. */ structured?: boolean;
}
/** Explicit host service collection and lifecycle requests. */
export class NodeServices {
  /** Retains shared node/task scope without checking remote services. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly node: string,
    private readonly tasks: () => Tasks,
  ) {}
  /** Lists native services and states; requires Sys.Audit on node. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["nodes", this.node, "services"], options),
      responseObject,
    );
  }
  /** Reads native state for an explicit managed service ID. */
  async state(
    service: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    validateService(service);
    return responseObject(
      await this.raw.get(
        ["nodes", this.node, "services", service, "state"],
        options,
      ),
    );
  }
  /** Requests start/stop/restart/reload once; requires Sys.Modify and may interrupt management. */
  async action(
    service: string,
    action: "start" | "stop" | "restart" | "reload",
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    validateService(service);
    operationParameters(
      { action },
      { action: ["start", "stop", "restart", "reload"] },
      false,
    );
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.post(
        ["nodes", this.node, "services", service, action],
        options,
      ),
    );
  }
}
/** Native host administration, separate from guest orchestration or arbitrary shell execution. */
export class NodeSystem {
  /** Explicit native service access. */ readonly services: NodeServices;
  /** Validates inert node identity without host probing. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly node: string,
    tasks: () => Tasks,
  ) {
    validateNodeName(node);
    this.services = new NodeServices(raw, node, tasks);
  }
  /** Reads DNS configuration; requires Sys.Audit. */
  async dns(options: ReadOptions = {}): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(["nodes", this.node, "dns"], options),
    );
  }
  /** Writes explicit host resolvers; native side effects may restart postfix and affect management resolution. */
  configureDNS(
    config: NodeDNSConfig,
    options: ReadOptions = {},
  ): Promise<unknown> {
    const parameters = operationParameters(
      config,
      { search: "string", dns1: "string", dns2: "string", dns3: "string" },
      false,
    );
    if (parameters.search === undefined) {
      throwValidationError("parameters", "required");
    }
    for (const key of ["dns1", "dns2", "dns3"]) {
      const value = parameters[key];
      if (value !== undefined && (typeof value !== "string" || !isIP(value))) {
        throwValidationError("parameters", "format");
      }
    }
    return this.raw.put(["nodes", this.node, "dns"], {
      ...options,
      parameters,
    });
  }
  /** Reads native wall-clock/timezone information. */
  async time(options: ReadOptions = {}): Promise<NodeTime> {
    const data = responseObject(
      await this.raw.get(["nodes", this.node, "time"], options),
    );
    return {
      timezone: textField(data, "timezone"),
      time: numberField(data, "time"),
      localtime: numberField(data, "localtime"),
    };
  }
  /** Sets host timezone only; requires Sys.Modify. Never sets arbitrary wall-clock time. */
  timezone(timezone: string, options: ReadOptions = {}): Promise<unknown> {
    const parameters = operationParameters(
      { timezone },
      { timezone: "string" },
      false,
    );
    return this.raw.put(["nodes", this.node, "time"], {
      ...options,
      parameters,
    });
  }
  /** Reads available update metadata only; never refreshes apt or installs packages implicitly. */
  async updates(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["nodes", this.node, "apt", "update"], options),
      responseObject,
    );
  }
  /** Reads native repository metadata; never enables/disables repositories. */
  async repositories(
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(["nodes", this.node, "apt", "repositories"], options),
    );
  }
  /** Reads subscription metadata; response may contain sensitive subscription identifiers. */
  async subscription(
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(["nodes", this.node, "subscription"], options),
    );
  }
  /** Reads the native capability index; does not claim compatibility from index presence alone. */
  async capabilities(
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["nodes", this.node, "capabilities"], options),
      responseObject,
    );
  }
  /** Reads bounded system log lines; caller owns sensitive log data. Requires Sys.Syslog. */
  async logs(options: NodeLogOptions = {}): Promise<Record<string, unknown>[]> {
    const parameters = operationParameters(options, {
      start: "integer",
      limit: "integer",
      since: "string",
      until: "string",
      service: "string",
    });
    const limit = options.limit ?? 100;
    if (limit < 1 || limit > 10000) {
      throwValidationError("parameters", "range");
    }
    return responseArray(
      await this.raw.get(["nodes", this.node, "syslog"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters: { ...parameters, limit },
      }),
      responseObject,
    );
  }
  /** Reads a finite native journal page; conflicting cursor/range/tail options fail before dispatch. */
  async journal(
    options: NodeJournalOptions = {},
  ): Promise<(string | Record<string, unknown>)[]> {
    const parameters = operationParameters(options, {
      since: "integer",
      until: "integer",
      startcursor: "string",
      endcursor: "string",
      lastentries: "integer",
      structured: "boolean",
    });
    const range =
      options.since !== undefined ||
      options.until !== undefined ||
      options.startcursor !== undefined ||
      options.endcursor !== undefined;
    if (
      (options.since !== undefined && options.startcursor !== undefined) ||
      (options.until !== undefined && options.endcursor !== undefined) ||
      (range && options.lastentries !== undefined)
    ) {
      throwValidationError("parameters", "format");
    }
    if (!range) {
      parameters.lastentries = options.lastentries ?? 100;
    }
    if (
      typeof parameters.lastentries === "number" &&
      (parameters.lastentries < 1 || parameters.lastentries > 10000)
    ) {
      throwValidationError("parameters", "range");
    }
    return responseArray(
      await this.raw.get(["nodes", this.node, "journal"], {
        ...(options.signal ? { signal: options.signal } : {}),
        parameters,
        responseFormat: "native-json",
      }),
      parseJournalEntry,
    );
  }
  /** Submits explicit host reboot/shutdown, returning native null acknowledgement rather than a task. */
  power(
    command: "reboot" | "shutdown",
    options: ReadOptions & {
      /** Explicit acknowledgement of host-wide disruption. */ confirm: true;
    },
  ): Promise<unknown> {
    operationParameters(options, { confirm: "boolean" });
    operationParameters(
      { command },
      { command: ["reboot", "shutdown"] },
      false,
    );
    if (options.confirm !== true) {
      throwValidationError("parameters", "required");
    }
    return this.raw.post(["nodes", this.node, "status"], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters: { command },
    });
  }
}
/** Allows native system service identifiers without shell syntax. */
function validateService(service: string): void {
  if (typeof service !== "string" || !/^[a-zA-Z0-9_.@:-]+$/.test(service)) {
    throwValidationError("parameters", "format");
  }
}

/** Validates native journal JSON strings or structured records without interpreting log contents. */
function parseJournalEntry(value: unknown): string | Record<string, unknown> {
  if (typeof value === "string") {
    return value;
  }
  return responseObject(value);
}
