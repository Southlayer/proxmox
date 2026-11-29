import { NodeSystem } from "./system.js";
import { NodeDevices } from "../hardware/index.js";
import { Certificates } from "../certificates/index.js";
import { NodeMetrics } from "../metrics/index.js";
import { Consoles } from "../console/index.js";
import { LXC } from "../lxc/collection.js";
import { Ceph } from "../ceph/ceph.js";
import { NodeBackups } from "../backups/backups.js";
import { NodeStorages } from "../storage/storage.js";
import type { RawApi } from "../../core/client.js";
import {
  responseObject,
  responseArray,
  textField,
  numberField,
  optionalNumber,
  validateNodeName,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { NodeInfo, NodeStatus, CpuInfo } from "./types.js";
import type { Tasks, NodeTasks } from "../../tasks/collection.js";
import { Qemu } from "../qemu/collection.js";
import { HostNetwork } from "./network.js";
import { Firewall } from "../firewall/firewall.js";

/** Validates one node discovery record, retaining unavailable fields as undefined. */
function parseNodeInfo(value: unknown): NodeInfo {
  const data = responseObject(value);
  return {
    node: textField(data, "node"),
    status: textField(data, "status"),
    cpu: optionalNumber(data, "cpu"),
    maxcpu: optionalNumber(data, "maxcpu"),
    mem: optionalNumber(data, "mem"),
    maxmem: optionalNumber(data, "maxmem"),
    uptime: optionalNumber(data, "uptime"),
    raw: { ...data },
  };
}
/** Validates host status and CPU/memory nested fields at the response boundary. */
function parseNodeStatus(value: unknown): NodeStatus {
  const data = responseObject(value);
  const cpu = responseObject(data.cpuinfo);
  const memory = responseObject(data.memory);
  return {
    uptime: numberField(data, "uptime"),
    idle: numberField(data, "idle"),
    cpu: numberField(data, "cpu"),
    cpuinfo: {
      cores: numberField(cpu, "cores"),
      cpus: numberField(cpu, "cpus"),
      sockets: numberField(cpu, "sockets"),
      model: textField(cpu, "model"),
    },
    memory: {
      free: numberField(memory, "free"),
      used: numberField(memory, "used"),
      total: numberField(memory, "total"),
      available: numberField(memory, "available"),
    },
    raw: { ...data },
  };
}
/** Cluster node collection; listing is explicit and handles do not perform I/O. */
export class Nodes {
  /**
   * Creates an inert collection.
   * @param raw - Shared authenticated native access.
   * @param getTasks - Lazy client-local task resolver; never called by listing.
   */
  constructor(
    private readonly raw: RawApi,
    private readonly getTasks: () => Tasks,
  ) {}
  /**
   * Lists nodes; utilization is ACL-sensitive and offline data may be missing.
   * @param options - Local cancellation.
   * @returns Typed native node entries.
   */
  async list(options: ReadOptions = {}): Promise<NodeInfo[]> {
    return responseArray(await this.raw.get(["nodes"], options), parseNodeInfo);
  }
  /**
   * Creates a node-scoped handle synchronously, without validating remote existence.
   * @param name - Cluster node name.
   * @returns Small node handle; never cached without bound.
   * @throws {ProxmoxValidationError} For invalid node names.
   */
  get(name: string): Node {
    validateNodeName(name);
    return new Node(this.raw, name, this.getTasks);
  }
}
/** Lightweight node scope with explicitly requested host and VM operations. */
export class Node {
  /** Explicit host services/DNS/time/logs/power administration. */
  get system(): NodeSystem {
    return new NodeSystem(this.raw, this.name, this.getTasks);
  }
  /** Native PCI/USB discovery, separate from the existing hardware() CPU method. */
  get devices(): NodeDevices {
    return new NodeDevices(this.raw, this.name);
  }
  /** Explicit certificate management; access performs no I/O or renewal. */
  get certificates(): Certificates {
    return new Certificates(this.raw, this.name, this.getTasks);
  }
  /** Explicit native historical data access; no collection starts on access. */
  get metrics(): NodeMetrics {
    return new NodeMetrics(
      this.raw,
      ["nodes", this.name],
      this.name,
      (options) => this.status(options),
    );
  }
  /** Native console creation; caller owns authenticated connection and cleanup. */
  get console(): Consoles {
    return new Consoles(this.raw, ["nodes", this.name], "node");
  }
  private lxcResource?: LXC;
  /** Lazy native container collection; construction performs no I/O. */
  get lxc(): LXC {
    return (this.lxcResource ??= new LXC(this.raw, this.name, this.getTasks));
  }
  private cephResource?: Ceph;
  /** Lazy Ceph administration through this requesting node; distributed status is cluster-wide. */
  get ceph(): Ceph {
    return (this.cephResource ??= new Ceph({
      raw: this.raw,
      tasks: this.getTasks,
      node: this.name,
    }));
  }

  private backupsResource?: NodeBackups;
  /** Lazy explicit backup submission for this node, separate from cluster schedules. */
  get backups(): NodeBackups {
    return (this.backupsResource ??= new NodeBackups(
      { raw: this.raw, tasks: this.getTasks },
      this.name,
    ));
  }

  private storageResource?: NodeStorages;
  /** Lazy node-local storage availability/content; cluster definitions live at client.storage. */
  get storage(): NodeStorages {
    return (this.storageResource ??= new NodeStorages(
      this.raw,
      this.name,
      this.getTasks,
    ));
  }

  private firewallResource?: Firewall;
  /** Lazy node firewall; no automatic activation or host network reload. */
  get firewall(): Firewall {
    return (this.firewallResource ??= new Firewall(
      { raw: this.raw, tasks: this.getTasks },
      ["nodes", this.name, "firewall"],
      "node",
    ));
  }
  private networkResource?: HostNetwork;
  /** Lazy host network configuration. Applying changes is explicit and can disconnect this node. */
  get network(): HostNetwork {
    return (this.networkResource ??= new HostNetwork(
      { raw: this.raw, tasks: this.getTasks },
      this.name,
    ));
  }
  private qemuResource: Qemu | undefined;
  /** Returns inert QEMU access sharing the client task registry and transport. */
  get qemu(): Qemu {
    this.qemuResource ??= new Qemu(this.raw, this.name, this.getTasks);
    return this.qemuResource;
  }
  private nodeTasks: NodeTasks | undefined;
  /** Returns node-scoped task history lazily using shared client task access. */
  get tasks(): NodeTasks {
    this.nodeTasks ??= this.getTasks().forNode(this.name);
    return this.nodeTasks;
  }
  /**
   * Creates a local handle without network activity.
   * @param raw - Shared authenticated native access.
   * @param name - Valid cluster node name.
   * @param getTasks - Lazy client-local task resolver.
   */
  constructor(
    private readonly raw: RawApi,
    /** Stable node name; handle creation does not prove remote existence. */
    public readonly name: string,
    private readonly getTasks: () => Tasks,
  ) {
    validateNodeName(name);
  }
  /**
   * Retrieves this node's discovery entry without probing the host.
   * @param options - Local cancellation.
   * @returns Entry if listed; absence is not an authorization-independent existence check.
   */
  async info(options: ReadOptions = {}): Promise<NodeInfo | undefined> {
    return (await new Nodes(this.raw, this.getTasks).list(options)).find(
      (entry) => entry.node === this.name,
    );
  }
  /**
   * Reads host status, utilization and CPU metadata; requires Sys.Audit on this node.
   * @param options - Local cancellation.
   * @returns Validated status with bytes/seconds/CPU ratio kept in native units.
   */
  async status(options: ReadOptions = {}): Promise<NodeStatus> {
    return parseNodeStatus(
      await this.raw.get(["nodes", this.name, "status"], options),
    );
  }
  /**
   * Reads CPU hardware metadata from the verified status endpoint.
   * @param options - Local cancellation.
   * @returns CPU model/socket/core/thread information; does not enumerate PCI or disks.
   */
  async hardware(options: ReadOptions = {}): Promise<CpuInfo> {
    return (await this.status(options)).cpuinfo;
  }
}
