import { ProxmoxResponseError } from "../../errors.js";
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
 * Lazy native QEMU Guest Agent information. No installation, polling, guest command
 * execution or VM start is implicit. Permissions depend on the verified native command.
 * Transport errors retain safe codes; ambiguous API failures are not mislabeled as
 * unavailable, stopped or unsupported without reliable evidence.
 */
export class GuestAgent {
  /** Retains the existing VM scope without network activity or background tasks. */
  constructor(private readonly scope: VmScope) {}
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
    const data = responseObject(value);
    if (!Object.hasOwn(data, "result")) {
      throw new ProxmoxResponseError();
    }
    return data.result;
  }
}
