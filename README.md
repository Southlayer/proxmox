# PVEKit

Guest Agent support is available at `vm.agent` and
`@southlayer/proxmox/guest-agent`: typed information, explicit readiness, guest
processes, bounded files and administrative operations.
See [Guest Agent scope](docs/guest-agent.md).

A lightweight, type-safe Proxmox VE SDK for server-side Node.js 24 and 26.
`@southlayer/proxmox` is private at version 0.1.0; publication requires approval.
Zero mandatory runtime dependencies. TypeScript declarations, JavaScript ESM and
native CommonJS loading are supported.

Native SDN is available through `client.sdn` and `/sdn`: zones, controllers,
cluster VNets, IPv4/IPv6 subnets, IPAM and explicit pending/apply operations.
Configuration writes never implicitly apply shared cluster changes.
See [SDN](docs/sdn.md) and [IPAM limitations](docs/ipam.md).
Host networking uses `node.network`; applying changes is explicit and can
disconnect management access. See [networking](docs/networking.md).
Scoped firewall resources use `client.firewall`, `node.firewall`, `vm.firewall`
and `vnet.firewall`; see [firewall usage and backend limits](docs/firewall.md).

```js
import { ProxmoxClient, auth } from "@southlayer/proxmox";

const client = new ProxmoxClient({
  endpoint: "https://pve.example.com:8006",
  auth: auth.token({ id: "sdk@pve!automation", secret: process.env.PVE_TOKEN }),
});
try {
  const nodes = await client.nodes.list();
  const vm = await client.qemu.find(100);
  if (vm) {
    console.log(await vm.status());
  }
} finally {
  await client.close();
}
```

VM handles are lazy and perform no network requests during construction:

```js
import {
  VMConfigBuilder,
  cpu,
  memory,
  disk,
  nic,
} from "@southlayer/proxmox/qemu";

const node = client.nodes.get("pve01");
const vm = node.qemu.get(104);
const config = new VMConfigBuilder()
  .name("web-01")
  .cpu(cpu.host(4))
  .memory(memory.gib(8))
  .disk(disk.scsi(0, { storage: "local-lvm", size: "40GiB", discard: true }))
  .interface(nic.virtio(0, { bridge: "vmbr0", firewall: true }))
  .guestAgent(true)
  .bootOrder("scsi0", "net0")
  .build();

// Explicit submission allocates a new VM and storage.
await (await node.qemu.create(104, config, { pool: "dev" })).wait();
await (await vm.start()).wait();

const active = await vm.config.get();
const update = await vm.configure({ memory: 16384 }, { digest: active.digest });
if (update) {
  await update.wait(); // native config writes may also complete with null
}
const pending = await vm.config.pending(); // never automatically reboots
```

Implemented: cluster/node discovery and status, VMID checks, shared task monitoring,
QEMU create/clone/template/migrate/delete, power operations, configuration and
pending changes, typed disks/NICs and snapshots. Builders accept ordinary typed
objects and return defensive snapshots. Memory uses MiB; explicit size helpers
distinguish GiB from decimal GB. Pool placement is a creation/clone option.

Cloud-Init is available through `vm.cloudInit` and `@southlayer/proxmox/cloud-init`:

```js
import { CloudInitBuilder } from "@southlayer/proxmox/cloud-init";
const settings = new CloudInitBuilder()
  .username("debian")
  .sshKey(publicKey)
  .network(0, {
    ipv4: { address: "192.0.2.100/24", gateway: "192.0.2.1" },
    ipv6: { mode: "auto" },
  })
  .dns(["1.1.1.1"])
  .build();
const result = await vm.cloudInit.configure(settings);
if (result) {
  await result.wait();
}
await vm.cloudInit.regenerate(); // no implicit start/reboot or guest-success claim
```

Scripts, packages and files use generated custom user-data through an explicit
application-owned snippet provider. Arbitrary YAML remains opaque and cannot be
silently merged. See [Cloud-Init](docs/cloud-init.md) for scripts, local files,
custom snippets, identity replacement, deployment ownership and provisioning.

Existing UPIDs can be restored without resubmitting work:

```js
const task = client.tasks.fromUPID(upid);
const reference = task.toJSON();
await client.tasks
  .fromReference(reference)
  .wait({ timeoutMs: 300_000, signal });
```

Monitoring is explicit, shared per task and bounded. Local abort/timeout stops
observation; remote cancellation is a separate `task.cancel()` request. Progress
remains null without reliable evidence. QEMU parsers expose per-copy
`phasePercent` separately from overall completion; no migration ETA is invented.

CommonJS: `const { ProxmoxClient, auth } = require('@southlayer/proxmox')`.
Public subpaths are `/qemu`, `/tasks`, `/cloud-init`, `/guest-agent`, `/sdn` and `/firewall`; unimplemented families are not exported.
Raw access accepts decoded path segments or conventional relative API paths:
`client.raw.get('/nodes/pve01/status', { signal })`. Raw responses are unknown
and require validation. Native writes are never automatically retried.

TLS certificate and hostname verification are enforced. Use a client-local
`ca` for private trust roots. Authentication supports API tokens, password realms
and existing tickets; password login/refresh is lazy and single-flight.
Interactive MFA/SSO is not implemented. Keep endpoints and remote import paths
under application control. Close clients to release owned sockets and local work.
Errors with `outcomeUnknown` require reconciliation before resubmission.
Disk destruction, power resets, snapshot rollback and VM deletion are explicit.

Contracts are pinned to upstream source and tested with mocked responses and
local HTTPS fixtures. **No live Proxmox release, storage backend or migration
compatibility is certified.** No live guest compatibility is certified.

See [QEMU usage and limitations](docs/qemu.md),
[task monitoring](docs/tasks.md), [compatibility](docs/compatibility.md),
[architecture](docs/architecture.md), [security](docs/security.md),
[errors](docs/errors.md) and [implementation status](docs/implementation-status.md).
[Roadmap](docs/roadmap.md) records M1–M11 and remaining integration gates.
Read-only [examples](examples/qemu.mjs) require explicit deployment credentials.

Development: `npm ci --ignore-scripts`, `npm run typecheck`, `npm test`,
`npm run docs:check`, `npm run lint`, `npm run test:package`, `npm audit`.
CI runs the same checks on Node.js 24 and 26.

Storage and backup resources are available through `client.storage`,
`node.storage`, `vm.backup` and `client.backups.jobs`. Native content transfer,
explicit retention/pruning and QEMU restore reuse existing transport/task controls.
See [storage](docs/storage.md), [backups](docs/backups.md) and
[restore safeguards](docs/restore.md). These APIs have source-contract and local
verification; live recovery testing is still required. Ceph remains the next
approved milestone until its implementation and independent checks are complete.
