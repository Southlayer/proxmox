import { ImageCatalog, TemplateCatalog } from "../resources/storage/catalog.js";
import { validatePositiveInteger } from "./request.js";
import { DEFAULT_CONCURRENCY } from "./limits.js";
import { collectEventSnapshot } from "../resources/events/sources.js";
import { discoverTopology } from "../resources/topology/index.js";
import { InfrastructureEvents } from "../resources/events/index.js";
import { Notifications } from "../resources/notifications/index.js";
import { MetricServers } from "../resources/metrics/servers.js";
import { Pools } from "../resources/pools/index.js";
import { Bulk } from "../resources/bulk/index.js";
import { Hardware } from "../resources/hardware/index.js";
import { ACMEAccounts } from "../resources/certificates/index.js";
import {
  Placement,
  PveCapacityProvider,
} from "../resources/placement/index.js";
import { Access } from "../resources/access/index.js";
import { HA } from "../resources/ha/index.js";
import { Replication } from "../resources/replication/index.js";
import { ClusterLXC } from "../resources/lxc/collection.js";
import { Backups } from "../resources/backups/backups.js";
import { StorageDefinitions } from "../resources/storage/definitions.js";
import { Session } from "../auth/session.js";
import { validateAuthentication } from "../auth/credentials.js";
import type { Authentication } from "../auth/index.js";
import { HttpsTransport, resolveTlsOptions } from "./transport.js";
import type {
  Transport,
  TransportOptions,
  RequestOptions,
  Method,
} from "./transport.js";
import { normalizeApiPath, prepareRequest, parseEndpoint } from "./request.js";
import type { ApiPath } from "./request.js";
import { requireRecord } from "./validation.js";
import { throwValidationError } from "../errors.js";
import { ProxmoxClosedError, ProxmoxCancellationError } from "../errors.js";
import { waitForOperation } from "./cancellation.js";
import { Cluster, parseVersion } from "../resources/cluster/cluster.js";
import type { ProxmoxVersion } from "../resources/cluster/types.js";
import { Nodes } from "../resources/nodes/nodes.js";
import { Tasks } from "../tasks/collection.js";
import type { TaskMonitoringOptions } from "../tasks/monitor-types.js";
import { TaskMonitor } from "../tasks/monitor.js";
import { ClusterQemu } from "../resources/qemu/collection.js";
import { SDN } from "../resources/sdn/sdn.js";
import { Firewall } from "../resources/firewall/firewall.js";

/** Cluster connection settings. Keep endpoint/CA configuration under application control. */
export interface ClientOptions extends TransportOptions {
  /** Bounded task monitoring capacity; no background polling is started by configuration. */
  taskMonitoring?: TaskMonitoringOptions;
  /** Credentials scoped to this cluster. */
  auth: Authentication;
  /** Optional caller-owned transport, never closed by this client. */
  transport?: Transport;
}
/** Raw parameters and cancellation; method and path are supplied by the verb helper. */
export type RawOptions = Omit<RequestOptions, "method" | "path">;
/**
 * Native API escape hatch. Responses remain unknown; callers validate endpoint-specific data.
 * Path strings are relative to /api2/json and may start with a single slash.
 * @example await client.raw.get('/nodes/pve01/status', { signal });
 */
export class RawApi {
  /**
   * Shares the client's authenticated request workflow; construction performs no I/O.
   * @param send - Callback responsible for authentication, dispatch and lifecycle.
   */
  constructor(private send: (options: RequestOptions) => Promise<unknown>) {}
  /**
   * Reads native data once. Required privileges depend on the chosen endpoint.
   * @param path - API-root-relative string or decoded segments.
   * @param options - Query parameters and local cancellation.
   * @returns Native unwrapped data; null differs from undefined empty success.
   * @throws {ProxmoxError} For invalid input, auth, network, timeout or cancellation.
   */
  get(path: ApiPath, options: RawOptions = {}): Promise<unknown> {
    return this.call("GET", path, options);
  }
  /**
   * Submits a native write once; may start remote tasks or change configuration.
   * @param path - API-root-relative string or decoded segments.
   * @param options - Native form parameters and local cancellation.
   * @returns Native data, including a bare UPID if the endpoint supplies one.
   * @throws {ProxmoxError} Check outcomeUnknown before deciding whether to resubmit.
   */
  post(path: ApiPath, options: RawOptions = {}): Promise<unknown> {
    return this.call("POST", path, options);
  }
  /**
   * Updates native configuration once, without automatic retries.
   * @param path - API-root-relative string or decoded segments.
   * @param options - Native form parameters and local cancellation.
   * @returns Unwrapped data; does not imply remote task completion.
   * @throws {ProxmoxError} A submitted write may have an unknown remote outcome.
   */
  put(path: ApiPath, options: RawOptions = {}): Promise<unknown> {
    return this.call("PUT", path, options);
  }
  /**
   * Explicitly requests a native deletion; potentially destructive, never retried.
   * @param path - API-root-relative string or decoded segments.
   * @param options - Native query parameters and local cancellation.
   * @returns Unwrapped response without inventing a uniform deletion result.
   * @throws {ProxmoxError} Local cancellation does not undo a remote deletion.
   */
  delete(path: ApiPath, options: RawOptions = {}): Promise<unknown> {
    return this.call("DELETE", path, options);
  }
  /**
   * Validates and snapshots raw inputs before asynchronous authentication begins.
   * @param method - Native HTTP operation.
   * @param path - Conventional string or decoded segments.
   * @param options - Scalar parameters and cancellation.
   * @returns Authenticated native response promise.
   */
  private async call(
    method: Method,
    path: ApiPath,
    options: RawOptions,
  ): Promise<unknown> {
    requireRecord(options, "request");
    return this.send(
      prepareRequest({ ...options, method, path: normalizeApiPath(path) }),
    );
  }
}
/**
 * Independent cluster client; construction performs no I/O or background polling.
 * Close it after use to release owned sockets and credential references.
 * @example
 * const client = new ProxmoxClient({ endpoint, auth: auth.token({ id, secret }) });
 * try {
 *   const version = await client.version();
 * } finally {
 *   await client.close();
 * }
 */
export class ProxmoxClient {
  /** Unified native image discovery; construction performs no I/O. */
  get images(): ImageCatalog {
    return new ImageCatalog(this);
  }
  /** Unified native compute template discovery; archives remain image content. */
  get templates(): TemplateCatalog {
    return new TemplateCatalog(this);
  }

  /** Safe automatic serialization without credentials, transport state or registered client objects. */
  toJSON() {
    return { type: "ProxmoxClient", closed: this.stop.signal.aborted };
  }
  /** Safe automatic Node.js inspection; never traverses retained authentication state. */
  [Symbol.for("nodejs.util.inspect.custom")]() {
    return this.toJSON();
  }

  /** Explicit single-cluster topology; detailed native reads require include selectors. */
  get topology() {
    return {
      /** Collects an ACL-filtered graph without background activity. */ get: (
        options: import("../resources/topology/discovery.js").TopologyDiscoveryOptions = {},
      ) => discoverTopology(this, "local", options),
    };
  }
  /** Explicit single-cluster polling source; construction performs no I/O. */
  get events(): InfrastructureEvents {
    return new InfrastructureEvents(async (signal, options) => {
      if (
        options.region !== undefined ||
        options.clusters !== undefined ||
        options.location !== undefined ||
        options.labels !== undefined
      ) {
        throwValidationError("parameters", "format");
      }
      const snapshot = await collectEventSnapshot(this, "local", options, {
        signal,
      });
      return [
        {
          cluster: "local",
          timestamp: Date.now(),
          available: true,
          value: snapshot.resources,
          unavailableScopes: snapshot.unavailableScopes,
        },
      ];
    }, this.stop.signal);
  }

  /** Native notification configuration; never sends messages during construction. */
  get notifications(): Notifications {
    return new Notifications(this.raw);
  }

  /** Native external metric exporter configuration; no SDK-owned export loop. */
  get metricServers(): MetricServers {
    return new MetricServers(this.raw);
  }

  /** Inert native resource pool collection. */
  get pools(): Pools {
    return new Pools(this.raw);
  }

  /** Explicit bounded operations; each callback uses the existing client transport limits. */
  get bulk(): Bulk {
    return new Bulk(this.stop.signal, this.bulkConcurrency);
  }

  private hardwareResource?: Hardware;
  /** Explicit cluster hardware mappings; no device scan occurs on access. */
  get hardware(): Hardware {
    return (this.hardwareResource ??= new Hardware(this.raw));
  }
  private acmeAccountsResource?: ACMEAccounts;
  /** Explicit cluster ACME account administration. */
  get acmeAccounts(): ACMEAccounts {
    return (this.acmeAccountsResource ??= new ACMEAccounts(
      this.raw,
      () => this.tasks,
    ));
  }
  private placementResource?: Placement;
  /** Read-only capacity discovery and ranking; does not reserve resources. */
  get placement(): Placement {
    return (this.placementResource ??= new Placement(
      new PveCapacityProvider(this),
    ));
  }
  private accessResource?: Access;
  /** Explicit native account/permission administration. */
  get access(): Access {
    return (this.accessResource ??= new Access(this.raw));
  }
  private haResource?: HA;
  /** Native HA policies and observations; never an SDK scheduler. */
  get ha(): HA {
    return (this.haResource ??= new HA(this.raw));
  }
  private replicationResource?: Replication;
  /** Native replication configuration; never starts a local scheduler. */
  get replication(): Replication {
    return (this.replicationResource ??= new Replication(this.raw));
  }
  private lxcResource?: ClusterLXC;
  /** On-demand cluster container discovery without caching node placement. */
  get lxc(): ClusterLXC {
    return (this.lxcResource ??= new ClusterLXC(
      () => this.cluster,
      (node) => this.nodes.get(node).lxc,
    ));
  }
  private backupsResource?: Backups;
  /** Lazy native backup schedules; no local scheduler or remote work starts on access. */
  get backups(): Backups {
    return (this.backupsResource ??= new Backups({
      raw: this.raw,
      tasks: () => this.tasks,
    }));
  }

  private storageResource?: StorageDefinitions;
  /** Lazy cluster storage definitions; node-local capacity is exposed through node.storage. */
  get storage(): StorageDefinitions {
    return (this.storageResource ??= new StorageDefinitions(this.raw));
  }

  private firewallResource?: Firewall;
  /** Lazy datacenter firewall; no activation or default policy change is implicit. */
  get firewall(): Firewall {
    return (this.firewallResource ??= new Firewall({
      raw: this.raw,
      tasks: () => this.tasks,
    }));
  }
  private sdnResource?: SDN;
  /** Returns inert cluster SDN access; mutations never implicitly apply configuration. */
  get sdn(): SDN {
    return (this.sdnResource ??= new SDN({
      raw: this.raw,
      tasks: () => this.tasks,
    }));
  }
  /** Authenticated low-level API; responses remain unknown. */
  readonly raw: RawApi;
  private readonly transport: Transport;
  private readonly owned: HttpsTransport | undefined;
  private readonly session: Session;
  private closed = false;
  private readonly stop = new AbortController();
  private clusterResource: Cluster | undefined;
  private nodesResource: Nodes | undefined;
  private tasksResource: Tasks | undefined;
  private readonly taskMonitoring: TaskMonitoringOptions;
  private qemuResource: ClusterQemu | undefined;
  /** Returns inert cluster-wide discovery; node placement is fetched only by list/find. */
  get qemu(): ClusterQemu {
    this.qemuResource ??= new ClusterQemu(
      () => this.cluster,
      (node) => this.nodes.get(node).qemu,
    );
    return this.qemuResource;
  }
  /** Creates inert task access lazily; no task is polled until explicitly requested. */
  get tasks(): Tasks {
    this.tasksResource ??= new Tasks(
      this.raw,
      this.stop.signal,
      this.taskMonitoring,
    );
    return this.tasksResource;
  }
  /** Returns the lazy node collection; accessing it performs no I/O. */
  get nodes(): Nodes {
    // Task scopes are resolved only when explicitly requested.
    this.nodesResource ??= new Nodes(this.raw, () => this.tasks);
    return this.nodesResource;
  }
  /** Creates a cluster resource lazily without network activity. */
  get cluster(): Cluster {
    this.clusterResource ??= new Cluster(this.raw);
    return this.clusterResource;
  }
  /**
   * Composes one validated credential snapshot and transport.
   * @param options - Trusted deployment settings; injected transports remain caller-owned.
   * @throws {ProxmoxValidationError} For malformed JavaScript options or credentials.
   */
  private readonly bulkConcurrency: number;
  /** Validates configuration before composing client-owned transport and lifecycle state. */
  constructor(options: ClientOptions) {
    requireRecord(options, "request");
    this.bulkConcurrency = Math.min(
      64,
      validatePositiveInteger(
        options.concurrency ?? DEFAULT_CONCURRENCY,
        "concurrency",
      ),
    );
    parseEndpoint(options.endpoint);
    resolveTlsOptions(options);
    if (
      options.transport &&
      (options.ca !== undefined || options.tls !== undefined)
    ) {
      throwValidationError("transport", "format");
    }
    // Validate before creating transport resources; retain only the small immutable settings snapshot.
    new TaskMonitor(this.stop.signal, options.taskMonitoring);
    this.taskMonitoring = { ...options.taskMonitoring };
    const authentication = validateAuthentication(options.auth);
    if (
      options.transport !== undefined &&
      (!options.transport || typeof options.transport.request !== "function")
    ) {
      throwValidationError("transport", "type");
    }
    if (options.transport) {
      this.owned = undefined;
      this.transport = options.transport;
    } else {
      this.owned = new HttpsTransport(options);
      this.transport = this.owned;
    }
    this.session = new Session(authentication, this.transport);
    this.raw = new RawApi(this.send.bind(this));
  }
  /**
   * Fetches native version details from GET /version; requires authentication.
   * @param options - Optional query settings and local cancellation signal.
   * @returns Validated version fields for the responding node; no live compatibility is inferred.
   * @throws {ProxmoxError} For auth, validation, network, timeout or cancellation failure.
   */
  async version(options: RawOptions = {}): Promise<ProxmoxVersion> {
    return parseVersion(await this.raw.get(["version"], options));
  }
  /**
   * Releases local waiters, drops credentials and destroys owned connections.
   * Never closes injected transports or cancels remote tasks. Idempotent.
   * JavaScript cannot guarantee secure memory erasure.
   * @returns When local shutdown has been requested; remote work may continue.
   */
  async close(): Promise<void> {
    this.closed = true;
    this.stop.abort();
    this.session.close();
    this.owned?.close();
  }
  /**
   * Authenticates once, then checks lifecycle state again before dispatch.
   * @param options - Validated immutable-by-contract request snapshot.
   * @returns Native response while respecting local shutdown/cancellation.
   * @throws {ProxmoxClosedError} If shutdown occurred during authentication.
   */
  private async send(options: RequestOptions): Promise<unknown> {
    if (this.closed) {
      throw new ProxmoxClosedError();
    }
    if (options.signal?.aborted) {
      throw new ProxmoxCancellationError();
    }
    const headers = await this.session.headers(options);
    // Authentication yields: shutdown or cancellation may have happened in the meantime.
    if (this.closed) {
      throw new ProxmoxClosedError();
    }
    if (options.signal?.aborted) {
      throw new ProxmoxCancellationError();
    }
    const signal = AbortSignal.any([
      this.stop.signal,
      ...(options.signal ? [options.signal] : []),
    ]);
    const operation = this.transport.request({ ...options, signal }, headers);
    return waitForOperation(
      operation,
      options.signal,
      this.stop.signal,
      options.method !== "GET",
    );
  }
}
