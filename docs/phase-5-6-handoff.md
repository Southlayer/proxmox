# Phase 5 and Phase 6 handoff

Implementation and local verification are complete. Phase 5 was independently
verified/committed before Phase 6 started. Phase 7 remains paused for owner review.
No push, publication, release, tag, history rewrite or production operation occurred.
Package metadata remains private 0.1.0, MIT; mandatory runtime dependencies: zero.

## Delivered APIs

Phase 5: lazy vm.agent information/capabilities, OS/hostname, sessions/time/timezone,
network interfaces/IPs, filesystems/disks, memory/vCPUs; explicit readiness; literal
argv spawn/exec; restored PID handles; sequential status/watch/wait with deadlines,
AbortSignal and client shutdown; decoded process output, numeric booleans and
truncation; bounded text/binary guest files; password/freeze/thaw/status/trim.

```js
const vm = client.nodes.get("pve01").qemu.get(103);
await vm.agent.waitUntilReady({ timeoutMs: 120000, signal });
const process = await vm.agent.spawn("uname", ["-a"], { signal });
const result = await process.wait({ timeoutMs: 30000, signal });
const hostname = await vm.agent.files.read("/etc/hostname", { maxBytes: 4096 });
```

Readiness is not Cloud-Init/application readiness. The explicit provisioning
verification workflow is in guest-agent.md. Local timeout/abort never implies
remote process termination. Raw native properties remain available.

Phase 6: Simple/VLAN/QinQ/VXLAN/EVPN zone definitions, BGP/EVPN controller CRUD,
cluster VNet CRUD, IPv4/IPv6 subnet CRUD with DHCP ranges/DNS/SNAT, native IPAM
backend CRUD/status and explicit VNet IP/MAC assign/update/release. Desired,
running and pending views remain distinct; shared apply/reversion is explicit.
Host networking and datacenter/node/VM/VNet firewall resources are first-class.
Rules, options, ordering, shared groups, aliases, IP sets, macros/references and
pure FirewallRuleBuilder snapshots are available with native scope restrictions.

```js
await client.sdn.vnets.create({ id: "v002711", zone: "private", tag: 10001 });
await client.sdn.vnets.get("v002711").subnets.create({
  cidr: "2001:db8::/64",
  gateway: "2001:db8::1",
});
const pending = await client.sdn.pending();
// Explicit operator decision; applies shared cluster configuration:
await (await client.sdn.apply()).wait();
await vm.firewall.rules.create({
  direction: "in",
  action: "ACCEPT",
  protocol: "tcp",
  destinationPort: "443",
  enabled: true,
});
```

Read-only deployment examples: examples/guest-agent.mjs and examples/networking.mjs.
Both pass node --check; they were not run against infrastructure. Dedicated usage,
privileges, warnings and native limits are in guest-agent.md, sdn.md, networking.md,
firewall.md and ipam.md. README remains concise.

## Decisions and resolved review findings

Existing transport/authentication, lazy resources, cancellation and task registry
are reused. No protocol engines, policy solver, tenant database, SSH dependency,
YAML parser, universal execution framework or second task system was introduced.
Guest PID monitoring remains distinct from Proxmox UPIDs. Existing QEMU NIC APIs
already cover VNet bridges, MAC/VLAN/firewall/rate/MTU/link/queues and digest guards.

Native arrays are ordered repeated form keys and defensively copied before auth.
Exec/exec-status/files are parsed independently from generic result-wrapped agent
commands. Output is already decoded by PVE and is not Base64-decoded again. Native
0/1 booleans are validated. File/process limits remain subordinate to HTTP limits.
Guest address validation uses node:net; OS fields preserve absence and unknown raw
properties. Exec deadlines validate before submission; malformed submitted password
responses retain unknown outcomes. No sensitive data is attached to automatic errors.

The pre-existing M4 ownership guard 10d3412 is preserved and covered by the full
suite: explicit custom-user/network replacement, unrelated reference preservation,
configuration digests and application-owned deployment/cleanup. No remote snippet
is automatically deleted or YAML merged.

Ordinary typed SDN definitions avoid builders for trivial CRUD. Native compounds
have focused serializers; FirewallRuleBuilder provides reusable match snapshots.
Native address validation uses Node plus integer comparisons, without private-only
address rules or a separate allocation database. No benchmarks/overhead estimates
are claimed.

## Native contract authority

See compatibility.md for endpoint/verb/response/permission coverage tables.
Official viewer/admin requests returned HTTP 403; pinned upstream schemas were used.

| Component                     | Pinned revision                          |
| ----------------------------- | ---------------------------------------- |
| qemu-server                   | 2f13e34784c5e0fee0df5d7e9669e732f57ef359 |
| QEMU v10.1.0 QGA              | f8b2f64e2336a28bf0d50b6ef8a7d8c013e9bcf3 |
| pve-http-server array decoder | 3d0d58d940d42bce4e5a5020e1f1b776cc437ec5 |
| pve-network 1.6.15            | 024540f0a61c90d4a39045c1ebbb3e5883a30e84 |
| pve-manager 9.3.1             | e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3 |
| pve-firewall 6.0.9            | 8381d964b9f1f546a6df59fe4f9975f8eca148ef |

Pins describe source contracts, not certified live PVE/guest/backend combinations.
No authorized live cluster was available or contacted.

## Verification

| Gate                                         | Node 24.13.0               | Node 26.13.1               |
| -------------------------------------------- | -------------------------- | -------------------------- |
| Reproducible npm ci --ignore-scripts         | Pass                       | Pass                       |
| Typecheck/build                              | Pass                       | Pass                       |
| Complete automated suite                     | 158 passed, 0 skipped      | 158 passed, 0 skipped      |
| Documentation guard                          | Pass                       | Pass                       |
| Formatting                                   | Pass                       | Pass                       |
| Installed npm tarball / export verification  | Pass                       | Pass                       |
| JavaScript ESM and CommonJS consumers        | Pass                       | Pass                       |
| Strict TypeScript ESM and CommonJS consumers | Pass                       | Pass                       |
| Dependency audit                             | 0 reported vulnerabilities | 0 reported vulnerabilities |

Commands: npm run typecheck, npm test (includes build), npm run docs:check,
npm run lint, npm run test:package, npm audit --ignore-scripts. New deployment
examples pass syntax checks. Tests use injected contracts and real local HTTPS/TLS
fixtures, including repeated argv/form bytes, already-decoded output, numeric
booleans, binary file encoding, HTTP limits and once-encoded CIDR paths. No live
integration test is included in the 158 passing local tests.

Exports: root, /qemu, /tasks, /cloud-init, /guest-agent, /sdn and /firewall.
Packed consumers verify native ESM/CommonJS class identity and strict declarations.
AGENTS.md remains local, ignored/untracked, absent from reachable history and
excluded from package contents. Unrelated .idea/ files are preserved and uncommitted.
No runtime or development dependencies were added or upgraded.

## Limits and outstanding integration work

- No live Proxmox, guest OS, storage/backend, network packet flow or isolation
  certification. No benchmarks were run. Existing Cloud-Init CLI/guest schema and
  deployment integration gates remain pending.
- Guest support depends on installed agent/OS/ACLs. Generic safe server errors
  cannot reliably distinguish stopped/unconfigured/unreachable/unsupported cases.
  No imaginary set-time, kill, streaming, environment or working-directory API.
- PID reuse/restarts invalidate assumptions. Output channels are capped at 256 KiB;
  file reads default to 64 KiB and cap at 512 KiB, below the native 16 MiB limit.
  Binary writes cap at 45 KiB and must also fit native Base64/form limits. Smaller
  HTTP caps remain authoritative. Native nanosecond JSON timestamps lose precision.
- Guest file writes overwrite explicitly. Filesystem freeze requires an external
  thaw/recovery strategy. Privileged agent access must not be exposed to untrusted
  tenants. Local cancellation does not undo remote effects.
- SDN apply is shared and non-transactional. Its parent task launches node workers;
  success alone does not certify every node reload. Pending overview reads are
  sequential; subnet changes are read through each VNet's subnets collection.
- Native subnet IDs collide on identical zone/CIDR pairs. There is no SDK-global
  uniqueness policy, but routing/IPAM backends can impose overlap constraints.
  IPAM status covers built-in pve DHCP zones and ACL-visible allocations only;
  no fabricated free-address reservation or GET VNet /ips endpoint is exposed.
- Host networking has no native digest in this API and can disconnect management.
  Coordinate writers and arrange out-of-band recovery before explicit apply.
- Firewall positions can stale; use native digests and coordinate modifications.
  Shared groups/aliases/IP sets require application ownership/authorization.
  VNet/forward rules and overlapping-VRF conntrack isolation depend on native
  backend/version support; legacy and nftables are not interchangeable guarantees.
- Additional SDN plugin types, fabrics/route maps, DNS backend administration,
  complete native option catalogs and unrelated resource families remain unwrapped.
  Verified typed core operations and raw escape hatches remain available. No
  speculative OVN, LayerNode policy or third-party orchestration was implemented.

Next action is owner review. Phase 7 requires explicit approval.

## Local implementation commits

| Commit  | Subject                                                          |
| ------- | ---------------------------------------------------------------- |
| ed0b269 | feat(transport): encode native string array parameters           |
| cc136ab | feat(guest-agent): complete process files and administration     |
| 0d5a697 | feat(sdn): add native configuration lifecycle and IPAM resources |
| 6aeb7c3 | feat(networking): add explicit host network management           |
| 2fbddfe | fix(sdn): require native stored subnet identifiers               |
| 58537d8 | fix(guest-agent): validate deadlines before starting commands    |
| 821836e | fix(guest-agent): preserve ambiguous password write outcomes     |
| 69ae9cc | feat(firewall): add scoped rules options and reusable policies   |
| d4582b0 | test(networking): verify native contracts and HTTPS encoding     |
| 9f08638 | fix(networking): validate native records and address VMIDs       |
| 848c9b5 | style(tests): clarify address validation fixture                 |
