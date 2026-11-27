import { processRegistry } from "./process-registry.js";
import { executeGuest } from "./execution.js";
import {
  guestCPUStatistics,
  guestDiskStatistics,
  guestLoad,
} from "./statistics.js";
import type {
  GuestCPUStatistics,
  GuestDiskStatistics,
  GuestLoad,
} from "./statistics.js";
import type { GuestExecutionResult } from "./execution.js";
import {
  ProxmoxError,
  ProxmoxResponseError,
  throwValidationError,
} from "../../errors.js";
import { GuestFiles } from "./files.js";
import { GuestProcess, validateGuestPid } from "./process.js";
import type { GuestProcessWaitOptions } from "./process.js";
import { pollGuest } from "./polling.js";
import type { GuestWaitOptions } from "./polling.js";
import {
  guestUser,
  guestTimezone,
  guestDisk,
  onlineResource,
} from "./information.js";
import type {
  GuestUser,
  GuestTimezone,
  GuestDisk,
  GuestOnlineResource,
} from "./information.js";
import { responseObject, responseArray, textField } from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { operationParameters, vmPath } from "../qemu/requests.js";
import type { VmScope } from "../qemu/requests.js";
import {
  capabilities,
  osInfo,
  networkInterface,
  filesystem,
} from "./contracts.js";
import type {
  GuestCapabilities,
  GuestOSInfo,
  GuestNetworkInterface,
  GuestFilesystem,
  GuestHostname,
} from "./types.js";

/**
 * Lazy native QEMU Guest Agent resources. No installation, polling, guest command
 * execution or VM start is implicit. Permissions depend on the verified native command.
 * Transport errors retain safe codes; ambiguous API failures are not mislabeled as
 * unavailable, stopped or unsupported without reliable evidence.
 */
export class GuestAgent {
  /** Reads native cumulative guest CPU milliseconds, not a synthesized utilization rate. */
  async cpuStatistics(
    options: ReadOptions = {},
  ): Promise<GuestCPUStatistics[]> {
    return responseArray(
      await this.request("GET", "get-cpustats", options),
      guestCPUStatistics,
    );
  }
  /** Reads native guest disk counters; no sector-size, byte-rate or capacity assumption is added. */
  async diskStatistics(
    options: ReadOptions = {},
  ): Promise<GuestDiskStatistics[]> {
    return responseArray(
      await this.request("GET", "get-diskstats", options),
      guestDiskStatistics,
    );
  }
  /** Reads native load windows; guest OS and QGA version determine their availability and meaning. */
  async load(options: ReadOptions = {}): Promise<GuestLoad> {
    return guestLoad(await this.request("GET", "get-load", options));
  }
  private filesResource?: GuestFiles;
  /** Retains the existing VM scope without network activity or background tasks.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: VmScope) {}
  /** Lazy guest-only file API; constructing it performs no I/O. */
  get files(): GuestFiles {
    return (this.filesResource ??= new GuestFiles(this.scope));
  }
  /** Explicit readiness polling. Only transient ping failures are retried, never permission failures. */
  async waitUntilReady(options: GuestWaitOptions = {}): Promise<void> {
    for await (const ready of pollGuest(
      async (signal) => {
        try {
          await this.ping({ signal });
          return true;
        } catch (error) {
          if (signal.aborted || !isTransientReadinessError(error)) {
            throw error;
          }
          return false;
        }
      },
      (ready) => ready,
      options,
      this.scope.tasks().closeSignal,
    )) {
      if (ready) {
        return;
      }
    }
  }
  /** Restores a guest PID handle without verifying liveness; guest restart/PID reuse can invalidate it. */
  fromPID(pid: number): GuestProcess {
    return new GuestProcess(this.scope, pid);
  }
  /**
   * Starts a guest executable with literal arguments; no shell, retry, UPID or host execution.
   * @param executable - Guest executable path/name, never interpreted by the SDK host.
   * @param args - Literal guest arguments; shell execution requires an explicit shell executable.
   * @param options - Local request cancellation. An ambiguous submission must be reconciled.
   * @returns A lazy process handle from the direct native pid response.
   */
  async spawn(
    executable: string,
    args: readonly string[] = [],
    options: ReadOptions = {},
  ): Promise<GuestProcess> {
    operationParameters(options, {});
    if (
      typeof executable !== "string" ||
      executable.length === 0 ||
      !Array.isArray(args)
    ) {
      throwValidationError("parameters", "type");
    }
    const command = [executable, ...args];
    if (
      command.length > 1024 ||
      command.some(
        (part) =>
          typeof part !== "string" ||
          part.includes("\0") ||
          !part.isWellFormed(),
      ) ||
      command.reduce((size, part) => size + Buffer.byteLength(part), 0) >
        16 * 1024
    ) {
      throwValidationError("parameters", "range");
    }
    const registry = processRegistry(this.scope);
    const releaseReservation = registry.reserve();
    try {
      const result = await this.scope.raw.post(
        vmPath(this.scope, "agent", "exec"),
        { ...options, parameters: { command } },
      );
      try {
        const pid = responseObject(result).pid;
        if (typeof pid !== "number") {
          throw new ProxmoxResponseError(true);
        }
        validateGuestPid(pid);
        releaseReservation();
        registry.spawned(this.scope, pid);
        return this.fromPID(pid);
      } catch {
        throw new ProxmoxResponseError(true);
      }
    } finally {
      releaseReservation();
    }
  }
  /** Starts once and monitors within one overall timeoutMs deadline, including submission; never kills remote execution. */
  async exec(
    executable: string,
    args: readonly string[] = [],
    options: GuestProcessWaitOptions = {},
  ): Promise<GuestExecutionResult> {
    return executeGuest(
      (signal) => this.spawn(executable, args, { signal }),
      options,
      this.scope.tasks().closeSignal,
    );
  }
  /** Lists guest sessions with login timestamps in seconds. */
  async users(options: ReadOptions = {}): Promise<GuestUser[]> {
    return responseArray(
      await this.request("GET", "get-users", options),
      guestUser,
    );
  }
  /** Reads guest timezone and UTC offset in seconds. */
  async timezone(options: ReadOptions = {}): Promise<GuestTimezone> {
    return guestTimezone(await this.request("GET", "get-timezone", options));
  }
  /** Reads epoch nanoseconds as a JSON number; values beyond 2^53 have native JSON precision loss. */
  async time(options: ReadOptions = {}): Promise<number> {
    const result = await this.request("GET", "get-time", options);
    if (typeof result !== "number" || !Number.isFinite(result)) {
      throw new ProxmoxResponseError();
    }
    return result;
  }
  /** Lists guest-visible disks; advanced address/SMART fields remain in raw. */
  async disks(options: ReadOptions = {}): Promise<GuestDisk[]> {
    return responseArray(
      await this.request("GET", "get-disks", options),
      guestDisk,
    );
  }
  /** Lists guest memory block online/offline state without changing it. */
  async memoryBlocks(
    options: ReadOptions = {},
  ): Promise<GuestOnlineResource[]> {
    return responseArray(
      await this.request("GET", "get-memory-blocks", options),
      (value) => onlineResource(value, "phys-index"),
    );
  }
  /** Reads native memory block size in bytes; does not synthesize unavailable information. */
  async memoryBlockInfo(options: ReadOptions = {}): Promise<{
    /** Native block size in bytes. */ size: number;
    /** Complete native fields. */ raw: Readonly<Record<string, unknown>>;
  }> {
    const data = responseObject(
      await this.request("GET", "get-memory-block-info", options),
    );
    if (
      typeof data.size !== "number" ||
      !Number.isSafeInteger(data.size) ||
      data.size < 0
    ) {
      throw new ProxmoxResponseError();
    }
    return { size: data.size, raw: { ...data } };
  }
  /** Lists guest logical processors without enabling or disabling them. */
  async vcpus(options: ReadOptions = {}): Promise<GuestOnlineResource[]> {
    return responseArray(
      await this.request("GET", "get-vcpus", options),
      (value) => onlineResource(value, "logical-id"),
    );
  }
  /** Explicit filesystem freeze; caller must arrange thaw/recovery even after local cancellation. */
  async fsFreeze(options: ReadOptions = {}): Promise<unknown> {
    return this.request("POST", "fsfreeze-freeze", options);
  }
  /** Explicitly thaws guest filesystems; never invoked implicitly by other operations. */
  async fsThaw(options: ReadOptions = {}): Promise<unknown> {
    return this.request("POST", "fsfreeze-thaw", options);
  }
  /** Reads native freeze state using the verified POST endpoint. */
  async fsFreezeStatus(
    options: ReadOptions = {},
  ): Promise<"frozen" | "thawed"> {
    const value = await this.request("POST", "fsfreeze-status", options);
    if (value !== "frozen" && value !== "thawed") {
      throw new ProxmoxResponseError();
    }
    return value;
  }
  /** Explicitly requests native guest filesystem trim; storage support and privileges are required. */
  async fsTrim(options: ReadOptions = {}): Promise<unknown> {
    return this.request("POST", "fstrim", options);
  }
  /** Changes a guest user's password explicitly; PVE performs native Base64 encoding, not the SDK. */
  async setPassword(options: {
    /** Guest account name. */ username: string;
    /** Sensitive plaintext or crypt hash. */ password: string;
    /** True for a supported crypt hash; default false. */ crypted?: boolean;
    /** Local cancellation only. */ signal?: AbortSignal;
  }): Promise<void> {
    const parameters = operationParameters(options, {
      username: "string",
      password: "string",
      crypted: "boolean",
    });
    if (
      typeof options.username !== "string" ||
      options.username.length === 0 ||
      !options.username.isWellFormed() ||
      options.username.includes("\0") ||
      typeof options.password !== "string" ||
      options.password.length < 5 ||
      options.password.length > 1024 ||
      !options.password.isWellFormed() ||
      options.password.includes("\0")
    ) {
      throwValidationError("parameters", "range");
    }
    const result = await this.scope.raw.post(
      vmPath(this.scope, "agent", "set-user-password"),
      {
        ...(options.signal === undefined ? {} : { signal: options.signal }),
        parameters,
      },
    );
    commandResult(result, true);
  }
  /**
   * Explicitly probes the agent. Readiness does not imply Cloud-Init/application readiness.
   * @param options - Local cancellation; requires VM.GuestAgent.Audit or Unrestricted.
   * @returns When native guest-ping succeeds.
   * @throws {ProxmoxError} For auth, permissions, unavailable agents or transport failure.
   */
  async ping(options: ReadOptions = {}): Promise<void> {
    const result = await this.request("POST", "ping", options);
    if (
      result !== null &&
      (typeof result !== "object" || Array.isArray(result))
    ) {
      throw new ProxmoxResponseError();
    }
  }
  /** Reads installed agent version and reported command capabilities; does not cache them. */
  async capabilities(options: ReadOptions = {}): Promise<GuestCapabilities> {
    return capabilities(await this.request("GET", "info", options));
  }
  /** Reads guest OS information, preserving absent and version-specific fields. */
  async osInfo(options: ReadOptions = {}): Promise<GuestOSInfo> {
    return osInfo(await this.request("GET", "get-osinfo", options));
  }
  /** Reads the guest-reported hostname without consulting VM naming configuration. */
  async hostname(options: ReadOptions = {}): Promise<GuestHostname> {
    const data = responseObject(
      await this.request("GET", "get-host-name", options),
    );
    return { hostname: textField(data, "host-name"), raw: { ...data } };
  }
  /** Lists guest NICs and IPv4/IPv6 addresses; no host networking changes occur. */
  async networkInterfaces(
    options: ReadOptions = {},
  ): Promise<GuestNetworkInterface[]> {
    return responseArray(
      await this.request("GET", "network-get-interfaces", options),
      networkInterface,
    );
  }
  /** Lists guest filesystem metadata and optional native byte utilization. */
  async filesystems(options: ReadOptions = {}): Promise<GuestFilesystem[]> {
    return responseArray(
      await this.request("GET", "get-fsinfo", options),
      filesystem,
    );
  }
  /**
   * Reads one verified command envelope through the shared authenticated transport.
   * Validates result presence separately from null/empty results, without echoing data.
   */
  private async request(
    method: "GET" | "POST",
    command: string,
    options: ReadOptions,
  ): Promise<unknown> {
    operationParameters(options, {});
    const path = vmPath(this.scope, "agent", command);
    const value =
      method === "GET"
        ? await this.scope.raw.get(path, options)
        : await this.scope.raw.post(path, options);
    return commandResult(value, method === "POST");
  }
}
/** Validates only native result-wrapped commands, retaining ambiguity after submitted writes. */
function commandResult(value: unknown, submittedWrite: boolean): unknown {
  try {
    const data = responseObject(value);
    if (!Object.hasOwn(data, "result")) {
      throw new ProxmoxResponseError(submittedWrite);
    }
    return data.result;
  } catch {
    throw new ProxmoxResponseError(submittedWrite);
  }
}
/** Only explicit ping may retry transient API/transport failures within its bounded deadline. */
function isTransientReadinessError(error: unknown): boolean {
  if (!(error instanceof ProxmoxError)) {
    return false;
  }
  return (
    ["connection", "timeout", "capacity"].includes(error.code) ||
    (error.code === "api" &&
      error.status !== undefined &&
      (error.status === 429 || error.status >= 500))
  );
}
