# PVEKit

**The developer-first SDK for Proxmox VE.**

A lightweight, type-safe TypeScript and JavaScript SDK for building infrastructure
automation, cloud platforms and virtualization management systems on Proxmox VE.
Developed by [SOUTHLayer](https://southlayer.de) as an independent open-source
project, with no official affiliation with or endorsement by Proxmox.

[![npm version](https://img.shields.io/npm/v/@southlayer/proxmox)](https://www.npmjs.com/package/@southlayer/proxmox)
[![Documentation](https://img.shields.io/badge/docs-GitBook-3884ff)](https://southlayer.gitbook.io/pvekit/)
[![MIT license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Node.js 24 and 26](https://img.shields.io/badge/Node.js-24%20%7C%2026-339933)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-typed-3178c6)](docs/architecture.md)
[![Zero runtime dependencies](https://img.shields.io/badge/runtime_dependencies-0-blue)](package.json)

[Documentation](https://southlayer.gitbook.io/pvekit/) ·
[npm package](https://www.npmjs.com/package/@southlayer/proxmox) ·
[Changelog](CHANGELOG.md)

## Installation

Install PVEKit from the public npm registry:

```bash
npm install @southlayer/proxmox
```

**Requirements:** Node.js 24 or 26. The package includes compiled JavaScript,
TypeScript declarations and guides. No TypeScript tooling is required at runtime.
ESM and native CommonJS loading are supported on the specified Node.js versions.

PVEKit is an early public release covering milestones M1–M8. Live Proxmox VE,
guest, networking, PBS recovery and Ceph integration verification remains
outstanding. Evaluate the SDK in a disposable environment before production use.

## Build from source

```bash
git clone https://github.com/southlayer/proxmox.git
cd proxmox
npm ci --ignore-scripts
npm run build
npm pack
```

Repository access may be required. To install the resulting tarball locally:

```bash
npm install /absolute/path/to/proxmox/southlayer-proxmox-0.1.3.tgz
```

## Quick start

```typescript
import { ProxmoxClient, auth } from "@southlayer/proxmox";

const secret = process.env.PVE_TOKEN;
if (!secret) {
  throw new Error("Set PVE_TOKEN in the application environment.");
}

const proxmox = new ProxmoxClient({
  endpoint: "https://pve.example.com:8006",
  auth: auth.token({ id: "automation@pve!sdk", secret }),
});

try {
  const nodes = await proxmox.nodes.list();
  console.log(nodes);
} finally {
  await proxmox.close();
}
```

Use a token with the privileges your application needs. HTTPS certificate and
hostname verification stay enabled; private deployments can supply a per-client
trusted CA. See [authentication](docs/authentication.md) and
[security](docs/security.md).

## Why PVEKit?

- **Readable resource APIs.** A handle describes what to operate on; an explicit
  method performs the request. Constructing clients and handles never contacts PVE.
- **Typed configuration without compound-string bookkeeping.** VM and Cloud-Init
  builders validate inputs and return defensive, reusable snapshots.
- **Explicit remote operations.** UPID tasks, guest processes and synchronous
  acknowledgements keep their actual native semantics.
- **A small runtime footprint.** Zero mandatory runtime dependencies, shared
  transport/task infrastructure and bounded local resource use.
- **An escape hatch.** `proxmox.raw` supports verified native endpoints without
  waiting for a dedicated high-level wrapper.

## Core capabilities

| Area                | Implemented scope                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| Connection          | API tokens, password/ticket sessions, on-demand renewal, custom CA, cancellation and typed errors    |
| Cluster and nodes   | Discovery, status, resources, versions and VMID checks                                               |
| QEMU/KVM            | Lazy VM handles, lifecycle, configuration/pending changes, disks, NICs, migration and snapshots      |
| Provisioning        | VMConfigBuilder; native Cloud-Init; scripts/YAML and application-owned snippet deployment            |
| Guest Agent         | Information, readiness, explicit process execution, bounded files and administration                 |
| Networking          | Native SDN zones/controllers/VNets/subnets, exposed IPAM, host networks and explicit apply           |
| Firewall            | Scoped rules/options, security groups, aliases, IP sets and native macros where supported            |
| Storage and backups | Cluster definitions, node capacity/content, transfers, vzdump, schedules, retention and QEMU restore |
| Ceph                | Health/metrics, MON/MGR/MDS, OSDs, pools, CRUSH/PG evidence, flags and CephFS                        |
| Operations          | Shared demand-driven task monitoring, incremental logs and source-verified progress parsers          |

This is deliberate typed coverage, not a claim to wrap every Proxmox endpoint.
See the [versioned contract and limitation tables](docs/compatibility.md).

## Practical examples

The following fragments use an application-owned `proxmox` client. Keep the same
`try/finally` shutdown pattern as the quick start. Mutating methods explicitly
request remote work; none of these operations runs when a handle is constructed.

### Create, start and monitor a VM

```typescript
import {
  VMConfigBuilder,
  cpu,
  memory,
  disk,
  nic,
} from "@southlayer/proxmox/qemu";

const node = proxmox.nodes.get("pve01");
const config = new VMConfigBuilder()
  .name("web-01")
  .cpu(cpu.host(4))
  .memory(memory.gib(8))
  .disk(disk.scsi(0, { storage: "local-lvm", size: "40GiB" }))
  .interface(nic.virtio(0, { bridge: "vmbr0", firewall: true }))
  .guestAgent(true)
  .build();

// Explicitly creates a VM and allocates storage. Coordinate VMID allocation.
await (await node.qemu.create(103, config)).wait();
const vm = node.qemu.get(103);
// Start only after supplying a bootable guest image/OS.
await (await vm.start()).wait();
```

VM start completion is separate from guest readiness. Install or import an
appropriate guest image/OS before the provisioning examples; Cloud-Init and the
Guest Agent must be available inside that guest. See [QEMU](docs/qemu.md).

### Configure Cloud-Init and static addressing

```typescript
import { CloudInitBuilder } from "@southlayer/proxmox/cloud-init";

const cloudConfig = new CloudInitBuilder()
  .username("debian")
  .sshKey(publicKey)
  .dns(["1.1.1.1"])
  .network(0, {
    ipv4: { address: "192.0.2.100/24", gateway: "192.0.2.1" },
    ipv6: { mode: "auto" },
  })
  .build();

// Explicitly attach a Cloud-Init drive to a vacant, appropriate slot if needed.
const attached = await vm.cloudInit.attachDrive("ide2", "local-lvm");
if (attached) {
  await attached.wait();
}
const configured = await vm.cloudInit.configure(cloudConfig);
if (configured) {
  await configured.wait();
}
await vm.cloudInit.regenerate();
```

Attach a Cloud-Init drive explicitly when needed; no VM restart is automatic.
Scripts/YAML use application-owned snippets. Native acceptance is separate from
guest initialization; see [Cloud-Init](docs/cloud-init.md).

### Execute through the Guest Agent

```typescript
await vm.agent.waitUntilReady({ timeoutMs: 120_000 });
const result = await vm.agent.exec("uname", ["-a"], { timeoutMs: 30_000 });
console.log(result.exitCode, result.stdout); // Explicit Linux guest command/output.
vm.agent.fromPID(result.pid).release(); // Release after every local observer is done.
```

Arguments are literal, without an implicit shell. Local timeout/cancellation does
not terminate the guest process. Guest Agent readiness is distinct from Cloud-Init
and application readiness. See [Guest Agent](docs/guest-agent.md).

### Create a private VNet

```typescript
await proxmox.sdn.zones.create({
  id: "private",
  type: "simple",
  nodes: ["pve01"],
});
await proxmox.sdn.vnets.create({
  id: "vnet01",
  zone: "private",
  alias: "application",
});

// Shared cluster-wide application is an explicit operation.
const apply = await proxmox.sdn.apply();
await apply.wait();
const evidence = await proxmox.sdn.verifyApply(apply);
```

The simple zone here is restricted to one node. Native backend configuration and
firewall policy determine isolation; parent apply success alone does not prove
successful deployment on every node. See [SDN](docs/sdn.md) and [IPAM](docs/ipam.md).

### Add a firewall rule

```typescript
await vm.firewall.rules.create({
  direction: "in",
  action: "ACCEPT",
  protocol: "tcp",
  destinationPort: "443",
  enabled: true,
  comment: "HTTPS to this guest",
});
```

Adding a rule does not activate a firewall or change its default policy. Review
native scopes/backends and permissions in the [firewall guide](docs/firewall.md).

### Back up a VM

```typescript
const backup = await vm.backup.create({
  storage: "backup",
  mode: "snapshot",
  compression: "zstd",
  protected: true,
});
if (backup) {
  await backup.wait();
}
```

New backups default pruning off. A native no-task response is not a completed
backup, and successful creation does not prove recoverability. See
[backups](docs/backups.md), [storage](docs/storage.md) and [restore](docs/restore.md).

### Read Ceph health

```typescript
const ceph = proxmox.nodes.get("pve01").ceph;
const status = await ceph.status();
console.log(status.health, status.capacity, status.osds);
```

Missing health remains unknown. Administration, replica changes and destructive
device/pool operations are explicit; see [Ceph](docs/ceph.md).

## Task monitoring

`task.wait()` reads status only; logs are demand-driven and observers share
polling. To monitor the backup above with progress, replace its wait with:

```typescript
import { backupProgress } from "@southlayer/proxmox/backups";

if (backup) {
  await backup.wait({
    timeoutMs: 300_000,
    signal,
    parser: backupProgress,
    onProgress(progress) {
      console.log(progress.phase, progress.phasePercent);
    },
  });
}
```

Percentages are null when reliable native evidence is unavailable. A phase
percentage is never silently promoted to an aggregate operation percentage.
Local cancellation, explicit remote cancellation, task failure and unknown remote
outcomes remain distinct. See [tasks](docs/tasks.md) and [errors](docs/errors.md).

## Package imports

Use the root or explicit subpaths; ESM imports and CommonJS `require()` share
class identities on the supported runtimes.

| Import                | Purpose                                                            |
| --------------------- | ------------------------------------------------------------------ |
| `@southlayer/proxmox` | ProxmoxClient, auth, public resources and errors                   |
| `/qemu`               | VM resources, VMConfigBuilder and device/unit helpers              |
| `/cloud-init`         | CloudInitBuilder, native configuration and snippet contracts       |
| `/guest-agent`        | Guest information, processes, files and administration             |
| `/sdn`                | Native zones, controllers, VNets, subnets and IPAM                 |
| `/firewall`           | Scoped firewall resources and rule builder                         |
| `/storage`            | Cluster definitions, node storage, volumes and transfer types      |
| `/backups`            | Backup resources, schedules, retention and progress parsers        |
| `/ceph`               | Native Ceph administration and typed observations                  |
| `/lxc`                | Container provisioning, lifecycle and configuration builder        |
| `/console`            | Native console descriptors; caller-owned authenticated connections |
| `/ha`                 | Initial native HA policy and status                                |
| `/replication`        | Native storage replication jobs and observations                   |
| `/metrics`            | Explicit node, guest and storage historical RRD reads              |
| `/tasks`              | UPID task handles, logs, wait/watch and monitoring types           |

```javascript
const { ProxmoxClient, auth } = require("@southlayer/proxmox");
```

## Architecture and runtime guarantees

Server-side Node.js only. No framework, mandatory runtime dependency, telemetry,
import-time I/O, implicit background polling or SDK-owned scheduler. Builders are
local configuration tools; explicit file loaders are bounded and never execute
supplied scripts on the SDK host.

Clients reuse authenticated transport with verified TLS, bounded concurrency and
responses, and explicit cancellation/shutdown. Large storage uploads use bounded
streaming. Submitted writes are never automatically retried; ambiguous outcomes
are surfaced for reconciliation. Raw access remains available:

```typescript
const native = await proxmox.raw.get("/nodes/pve01/status", { signal });
```

Shared monitoring and bounded guest-process result retention do not coordinate
external clients or eliminate native concurrency races. Applications own tenant
authorization, placement policy and operational coordination.

## Documentation

**[Read the PVEKit documentation on GitBook](https://southlayer.gitbook.io/pvekit/).**

The documentation is the starting point for installation, SDK usage and native
Proxmox VE concepts. The repository also includes a
[documentation index](docs/README.md) and
[generated API reference](docs/api/README.md) for the public package subpaths.

### Repository guides

| Guide                                    | Guide                                                       |
| ---------------------------------------- | ----------------------------------------------------------- |
| [Architecture](docs/architecture.md)     | [Compatibility and native contracts](docs/compatibility.md) |
| [Authentication](docs/authentication.md) | [Security](docs/security.md)                                |
| [QEMU/KVM](docs/qemu.md)                 | [Cloud-Init](docs/cloud-init.md)                            |
| [Guest Agent](docs/guest-agent.md)       | [Tasks](docs/tasks.md)                                      |
| [SDN](docs/sdn.md)                       | [Host networking](docs/networking.md)                       |
| [Firewall](docs/firewall.md)             | [IPAM](docs/ipam.md)                                        |
| [Storage](docs/storage.md)               | [Backups](docs/backups.md)                                  |
| [Restore](docs/restore.md)               | [Ceph](docs/ceph.md)                                        |
| [Errors](docs/errors.md)                 | [Roadmap](docs/roadmap.md)                                  |

Guides are included in the packed package. The [implementation status](docs/implementation-status.md)
and [Phase 7/8 handoff](docs/phase-7-8-handoff.md) record verification and remaining gates.

## Compatibility and limitations

Node.js 24 and 26; TypeScript and plain JavaScript; ESM and native CommonJS.
Contracts are checked against pinned upstream schemas and source revisions,
with mocked contracts, local TLS fixtures and installed-package consumers.
**No live Proxmox or Ceph compatibility or production safety certification is claimed.**

Native API differences matter: not every write returns a task, custom snippets
can replace generated Cloud-Init data, cluster SDN apply can be partial, and thin
storage availability is not guaranteed physical capacity. Experimental storage
copy, independent PBS administration, dedicated REST Ceph installation and other
unexposed capabilities are not fabricated. Consult [compatibility](docs/compatibility.md)
before relying on a particular release, storage backend or operation.

## Roadmap

M1–M8 cover the foundation through Ceph; M9–M9.2 add virtualization, advanced
infrastructure, metrics and placement. The M10–M18 roadmap adds stabilization,
release engineering, native extensions, declarative plans, provisioning, Fleet,
advanced capacity, events, topology and stable API preparation. Local implementation
is ready for feature freeze; live and release qualification remain pending. See
the [complete roadmap](docs/roadmap.md) and [acceptance report](docs/feature-freeze-report.md).

## Contributing

Use the supported Node.js versions and a reproducible installation. Relevant
checks before proposing a change:

```bash
npm ci --ignore-scripts
npm run typecheck
npm test
npm run docs:check
npm run lint
npm run test:package
npm audit
```

Keep changes focused, document native contract provenance and add regression
coverage. Follow the established readable resource architecture, English JSDoc
and scoped Conventional Commits. Do not run infrastructure mutations or contact a
production cluster without explicit authorization. Integration checks need a
separately authorized disposable environment.

## License

[MIT](LICENSE) · PVEKit is an independent project developed by SOUTHLayer.
Proxmox VE is a product of Proxmox Server Solutions GmbH.

New resource guides: [LXC](docs/lxc.md), [consoles](docs/console.md),
[HA](docs/ha.md), [replication](docs/replication.md), [metrics](docs/metrics.md),
[integration testing](docs/integration-testing.md), [benchmarks](docs/benchmarks.md)
and [PBS SDK proposal](docs/pbs-sdk-proposal.md). The
[cycle handoff](docs/implementation-cycle-handoff.md) records implemented coverage,
local results and outstanding live acceptance gates.

## Metrics and placement

```typescript
const vm = proxmox.nodes.get("pve01").qemu.get(105);
const current = await vm.metrics.current();
const history = await vm.metrics.history({ timeframe: "hour", cf: "AVERAGE" });
for await (const sample of vm.metrics.watch({ interval: 2000, signal })) {
  console.log(sample.network.bytesInPerSecond);
}
const candidates = await proxmox.placement.find({
  cores: 4,
  memory: 16384,
  storage: "100GiB",
  strategy: "least-utilized",
});
```

Memory requests use MiB. Observed host QEMU memory and allocated guest memory
are different measurements; unavailable guest data stays unavailable. Watchers
are explicitly requested polling. Placement returns read-only snapshots and does
not reserve capacity. See [metrics](docs/metrics.md), [placement](docs/placement.md),
[access](docs/access.md), [certificates](docs/certificates.md) and
[hardware](docs/hardware.md). Live acceptance and development-tool audit limitations
are recorded in the [requirement matrix](docs/requirements-cycle.md).

## Roadmap continuation

The primary package now includes Fleet, capacity, pools, declarative configuration,
provisioning, bulk operations, inferred events and observed topology modules.
These additions have explicitly bounded supported subsets; the complete roadmap
has completed local feature-freeze acceptance. Live and release qualification remain pending. See [current requirement tracking](docs/roadmap-next-checklist.md),
[Fleet](docs/fleet.md), [declarative configuration](docs/declarative.md),
[provisioning](docs/provisioning.md), [bulk](docs/bulk.md), [events](docs/events.md),
[topology](docs/topology.md) and [stability policy](docs/stability-and-release.md).
CLI, MCP and independent PBS administration are outside the SDK roadmap.

The unified `client.templates` and `client.images` catalogs and native
`client.sdn.prefixLists` / `client.sdn.routeMaps` policy resources reuse existing
resource semantics. See [catalog and routing guide](docs/catalog-routing.md),
[complete public API inventory](docs/public-api-inventory.md) and the
[feature-freeze report](docs/feature-freeze-report.md) for verified scope and limits.
