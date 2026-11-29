import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
/** Common native external metric server settings. */
export interface MetricServerSettings {
  /** Native destination hostname or IP; trusted deployment configuration. */ server?: string;
  /** Destination TCP/UDP port. */ port?: number;
  /** Disable native exporting. */ disable?: boolean;
  /** Datagram MTU bytes. */ mtu?: number;
  /** Native connect timeout seconds. */ timeout?: number;
}
/** Native InfluxDB connection configuration. */
export interface InfluxDBSettings extends MetricServerSettings {
  /** Native transport protocol; upstream defaults to UDP. */ influxdbproto?:
    "udp" | "http" | "https";
  /** InfluxDB organization for HTTP v2. */ organization?: string;
  /** InfluxDB bucket/database. */ bucket?: string;
  /** Sensitive native token (or compatibility user:password); never persisted by SDK. */ token?: string;
  /** Explicit remote TLS verification policy; secure upstream default true. */ "verify-certificate"?: boolean;
  /** HTTP batch size bytes. */ "max-body-size"?: number;
  /** Reverse proxy API path prefix. */ "api-path-prefix"?: string;
}
/** Native Graphite connection configuration. */
export interface GraphiteSettings extends MetricServerSettings {
  /** Native protocol, upstream default UDP. */ proto?: "udp" | "tcp";
  /** Native metric root path. */ path?: string;
}
/** Supported native backends, not a separate SDK monitoring service. */
export type MetricServerCreate =
  | ({
      /** InfluxDB plugin. */
      type: "influxdb";
    } & InfluxDBSettings & {
        /** Required destination. */ server: string;
        /** Required destination port. */ port: number;
      })
  | ({
      /** Graphite plugin. */
      type: "graphite";
    } & GraphiteSettings & {
        /** Required destination. */ server: string;
      });
/** Native metric destinations; all network delivery is performed by Proxmox. */
export class MetricServers {
  /** Captures authenticated API access without listing or connecting. @internal */
  constructor(private readonly raw: RawApi) {}
  /** Lists only native summary fields, requiring Sys.Audit on /. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "metrics", "server"], options),
      responseObject,
    );
  }
  /** Creates an inert destination handle; native backend existence is checked remotely on operations. */
  get(id: string): MetricServer {
    validateServerId(id);
    return new MetricServer(this.raw, id);
  }
  /** Creates native configuration and triggers Proxmox's native connection test; requires Sys.Modify. */
  create(
    id: string,
    config: MetricServerCreate,
    options: ReadOptions = {},
  ): Promise<unknown> {
    validateServerId(id);
    if (!config || typeof config !== "object" || Array.isArray(config)) {
      throwValidationError("parameters", "type");
    }
    const { type, ...settings } = config;
    if (type !== "influxdb" && type !== "graphite") {
      throwValidationError("parameters", "format");
    }
    const parameters = serverParameters(type, settings);
    if (
      typeof parameters.server !== "string" ||
      (type === "influxdb" && parameters.port === undefined)
    ) {
      throwValidationError("parameters", "required");
    }
    return this.raw.post(["cluster", "metrics", "server", id], {
      ...options,
      parameters: { type, ...parameters },
    });
  }
}
/** Explicit native configuration handle with no local export loop. */
export class MetricServer {
  /** Retains native destination identity without remote discovery. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly id: string,
  ) {
    validateServerId(id);
  }
  /** Reads native configuration, stripping any sensitive token if future native schemas return it. */
  async info(options: ReadOptions = {}): Promise<Record<string, unknown>> {
    const { token, ...data } = responseObject(
      await this.raw.get(["cluster", "metrics", "server", this.id], options),
    );
    void token;
    return data;
  }
  /** Applies a caller-specified backend schema; native plugin validates actual configured type and tests destination connectivity. */
  configure(
    type: "influxdb" | "graphite",
    config: InfluxDBSettings | GraphiteSettings,
    options: ReadOptions = {},
  ): Promise<unknown> {
    return this.raw.put(["cluster", "metrics", "server", this.id], {
      ...options,
      parameters: serverParameters(type, config),
    });
  }
  /** Explicit native enable/disable operation, including native connection-test behavior. */
  setEnabled(enabled: boolean, options: ReadOptions = {}): Promise<unknown> {
    if (typeof enabled !== "boolean") {
      throwValidationError("parameters", "type");
    }
    return this.raw.put(["cluster", "metrics", "server", this.id], {
      ...options,
      parameters: { disable: !enabled },
    });
  }
  /** Deletes native exporter configuration; does not delete external monitoring data. */
  delete(options: ReadOptions = {}): Promise<unknown> {
    return this.raw.delete(["cluster", "metrics", "server", this.id], options);
  }
}
/** Validates trusted native configuration IDs without echoing caller values. */
function validateServerId(id: string): void {
  if (typeof id !== "string" || !/^[A-Za-z][A-Za-z0-9_-]+$/.test(id)) {
    throwValidationError("parameters", "format");
  }
}
/** Serializes only verified plugin fields, preserving false and zero. */
function serverParameters(
  type: "influxdb" | "graphite",
  config: InfluxDBSettings | GraphiteSettings,
) {
  if (type !== "influxdb" && type !== "graphite") {
    throwValidationError("parameters", "format");
  }
  const common = {
    server: "string",
    port: "integer",
    disable: "boolean",
    mtu: "integer",
    timeout: "integer",
  } as const;
  const parameters = operationParameters(
    config,
    type === "influxdb"
      ? {
          ...common,
          influxdbproto: ["udp", "http", "https"],
          organization: "string",
          bucket: "string",
          token: "string",
          "verify-certificate": "boolean",
          "max-body-size": "integer",
          "api-path-prefix": "string",
        }
      : { ...common, proto: ["udp", "tcp"], path: "string" },
    false,
  );
  if (
    typeof parameters.port === "number" &&
    (parameters.port < 1 || parameters.port > 65536)
  ) {
    throwValidationError("parameters", "range");
  }
  for (const key of ["max-body-size"]) {
    if (typeof parameters[key] === "number" && parameters[key] < 1) {
      throwValidationError("parameters", "range");
    }
  }
  if (
    typeof parameters.mtu === "number" &&
    (parameters.mtu < 512 || parameters.mtu > 65536)
  ) {
    throwValidationError("parameters", "range");
  }
  if (typeof parameters.timeout === "number" && parameters.timeout < 0) {
    throwValidationError("parameters", "range");
  }
  return parameters;
}
