import { ClusterMetrics } from "../metrics/index.js";
import type { RawApi } from "../../core/client.js";
import { requireRecord } from "../../core/validation.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import {
  responseObject,
  responseArray,
  textField,
  optionalNumber,
  optionalText,
  optionalBoolean,
  validateVmid,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type {
  ClusterResource,
  ClusterStatus,
  ProxmoxVersion,
} from "./types.js";

/** Parses version data from the verified GET /version contract. */
export function parseVersion(value: unknown): ProxmoxVersion {
  const data = responseObject(value);
  return {
    version: textField(data, "version"),
    release: textField(data, "release"),
    repoid: textField(data, "repoid"),
  };
}
/** Parses one status entry, accepting numeric native booleans. */
function parseClusterStatus(value: unknown): ClusterStatus {
  const data = responseObject(value);
  const type = textField(data, "type");
  if (type !== "cluster" && type !== "node") {
    throw new ProxmoxResponseError();
  }
  return {
    type,
    id: textField(data, "id"),
    name: textField(data, "name"),
    quorate: optionalBoolean(data, "quorate"),
    online: optionalBoolean(data, "online"),
    local: optionalBoolean(data, "local"),
    nodes: optionalNumber(data, "nodes"),
    version: optionalNumber(data, "version"),
    raw: { ...data },
  };
}
/** Parses typed discovery fields while retaining additional native resource data. */
function parseResource(value: unknown): ClusterResource {
  const data = responseObject(value);
  return {
    id: textField(data, "id"),
    type: textField(data, "type"),
    name: optionalText(data, "name"),
    status: optionalText(data, "status"),
    node: optionalText(data, "node"),
    vmid: optionalNumber(data, "vmid"),
    cpu: optionalNumber(data, "cpu"),
    mem: optionalNumber(data, "mem"),
    maxmem: optionalNumber(data, "maxmem"),
    uptime: optionalNumber(data, "uptime"),
    raw: { ...data },
  };
}
/** Native resource selection supported by GET /cluster/resources. */
export interface ResourceOptions extends ReadOptions {
  /** Upstream resource category; vm includes both QEMU and LXC. */
  type?: "vm" | "storage" | "node" | "sdn";
}
/** Cluster-wide reads. Construction never fetches data or allocates VMIDs. */
export class Cluster {
  /** Explicit ACL-visible native resource metrics, without unsafe aggregate totals. */
  get metrics(): ClusterMetrics {
    return new ClusterMetrics((options) => this.resources(options));
  }
  /** Reads native Corosync membership configuration; requires Sys.Audit on /. */
  async membership(
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "config", "nodes"], options),
      responseObject,
    );
  }
  /** Reads native Corosync totem settings without modifying quorum or cluster membership. */
  async configuration(
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    return responseObject(
      await this.raw.get(["cluster", "config", "totem"], options),
    );
  }
  /** Shares authenticated native access. @param raw - Client-local raw API. */
  constructor(private readonly raw: RawApi) {}
  /**
   * Reads quorum and member status; requires Sys.Audit on /.
   * @param options - Local cancellation.
   * @returns Native cluster/node entries; standalone nodes need not have a cluster entry.
   */
  async status(options: ReadOptions = {}): Promise<ClusterStatus[]> {
    return responseArray(
      await this.raw.get(["cluster", "status"], options),
      parseClusterStatus,
    );
  }
  /**
   * Discovers only resources visible through the caller's ACLs.
   * @param options - Optional upstream category and cancellation.
   * @returns Typed native resources; no implicit per-node requests.
   */
  async resources(options: ResourceOptions = {}): Promise<ClusterResource[]> {
    requireRecord(options, "request");
    if (
      options.type !== undefined &&
      (typeof options.type !== "string" ||
        !["vm", "storage", "node", "sdn"].includes(options.type))
    ) {
      throwValidationError("parameters", "format");
    }
    const parameters = options.type === undefined ? {} : { type: options.type };
    return responseArray(
      await this.raw.get(["cluster", "resources"], { ...options, parameters }),
      parseResource,
    );
  }
  /**
   * Lists visible QEMU VMs and LXC containers on demand.
   * @param options - Local cancellation.
   * @returns Current discovery snapshots; migration can invalidate recorded nodes.
   */
  async guests(options: ReadOptions = {}): Promise<ClusterResource[]> {
    const resources = await this.resources({ ...options, type: "vm" });
    return resources.filter(
      (resource) => resource.type === "qemu" || resource.type === "lxc",
    );
  }
  /** Finds a visible guest by VMID without caching its migration-sensitive node. */
  async findGuest(
    vmid: number,
    options: ReadOptions = {},
  ): Promise<ClusterResource | undefined> {
    validateVmid(vmid);
    return (await this.guests(options)).find(
      (resource) => resource.vmid === vmid,
    );
  }
  /**
   * Asserts a VMID is free and satisfies cluster next-id policy at request time.
   * @param vmid - Candidate ID; never reserved by this request.
   * @param options - Local cancellation.
   * @returns The candidate when accepted; upstream validation errors propagate rather than meaning false.
   */
  async assertVmidAvailable(
    vmid: number,
    options: ReadOptions = {},
  ): Promise<number> {
    validateVmid(vmid);
    return this.readNextId({ ...options, parameters: { vmid } });
  }
  /** Returns a free VMID under cluster policy; concurrent allocators must coordinate externally. */
  async nextVmid(options: ReadOptions = {}): Promise<number> {
    return this.readNextId(options);
  }
  /** Validates an upstream VMID without assuming allocation is atomic. */
  private async readNextId(
    options: ReadOptions &
      Pick<import("../../core/client.js").RawOptions, "parameters">,
  ): Promise<number> {
    const value = await this.raw.get(["cluster", "nextid"], options);
    if (
      typeof value !== "number" ||
      !Number.isSafeInteger(value) ||
      value < 100 ||
      value > 999_999_999
    ) {
      throw new ProxmoxResponseError();
    }
    return value;
  }
}
