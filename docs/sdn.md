# Native SDN

`client.sdn` is lazy and cluster-scoped. VNets belong to zones, not compute nodes.
Native node restrictions determine deployment. The SDK configures Proxmox; it does
not run BGP/EVPN/VXLAN engines or add tenant/business allocation policies.

```js
await client.sdn.zones.create({
  id: "private",
  type: "vxlan",
  peers: ["192.0.2.10", "192.0.2.11"],
  mtu: 1450,
});
await client.sdn.vnets.create({ id: "v002711", zone: "private", tag: 10001 });
await client.sdn.vnets.get("v002711").subnets.create({
  cidr: "10.10.10.0/24",
  gateway: "10.10.10.1",
});
const pending = await client.sdn.pending();
// Explicit operator authorization: applies SHARED cluster pending configuration.
await (await client.sdn.apply()).wait();
```

Zones support Simple, VLAN, QinQ, VXLAN and EVPN configurations, validated by type.
BGP/EVPN controllers are explicit configuration resources. Simple static routes
require an explicit dedicated VRF; default routes are never inserted by the SDK.
Other native released types and fabric/route-map administration are not wrapped;
raw access remains available. No speculative OVN contract is implemented.

Collections expose list; get(id) creates inert handles with config/update/delete.
Subnet handles use stored zone-address-prefix IDs from list(), not creation CIDRs:
upstream schemas accept CIDRs syntactically but read lookup indexes stored IDs.
Use `{running:true}` for applied views or `{pending:true}` for native differences.
Desired is the default. SDN.pending sequentially returns zone/VNet/controller
views; inspect VNet.subnets.list({pending:true}) for subnet differences. It is
not an atomic snapshot of all SDN families. IPAM backend configuration is distinct.

Writes stage native shared configuration; none implicitly applies it. Update
controls accept native digest and delete fields with collision protection. Zone
updates require the existing type for local compatibility validation; controller
updates require core settings. Native create/delete do not expose digest controls.
Use an application-owned distributed lock/serialization across all cluster writers.
Local validations and separate reads do not isolate concurrent native changes.

apply uses native PUT /cluster/sdn and returns the existing shared task handle.
Its parent task launches node reload workers; parent success alone cannot certify
all node reloads. Inspect node status explicitly using sdn.status(node).
revertPending explicitly invokes native POST /cluster/sdn/rollback and discards
shared pending state, including changes by other callers. It is not rollback of
already applied topology or an atomic transaction. No automatic reversion occurs.

VNet tags are checked against the selected native zone: VLAN/QinQ 1–4094,
VXLAN/EVPN 1–16777215; Simple tags are rejected. A tag mutation performs a zone
read; no discovery cache is retained. Unknown native fields and lifecycle evidence
remain available in raw. Native source revisions/permissions are in compatibility.md.

Subnets support IPv4/IPv6, public networks, explicit gateways, DHCP ranges, DNS
server/prefix and SNAT. CIDRs must be canonical. Gateways must match family and
membership except the native IPv4 /32 point-to-point exception. DNS servers must
match family. Ranges must be ordered within the subnet and non-overlapping.
There is no SDK-global uniqueness policy, but native IDs are zone-CIDR based:
identical CIDRs within one zone collide even across different VNets. Separate
zones/backend routing domains can still impose additional overlap restrictions.
VLAN-aware VNets cannot contain native subnets. Backend permissions/capabilities
and deployment remain authoritative, not fabricated isolation guarantees.

Simple zones do not provide cross-node connectivity by themselves. VXLAN does
not itself prevent spoofing, DHCP abuse or unauthorized forwarding. Review zone
routing, VNet isolation, firewall policy, IP/MAC filtering and backend support.
No Internet routing, firewall activation or guest command is automatic.

Attach a VM NIC through the existing API, preserving occupied-slot/digest guards:

```js
const update = await vm.interfaces.get(1).add({
  model: "virtio",
  bridge: "v002711",
  firewall: true,
  queues: 4,
});
if (update) {
  await update.wait();
}
```

This does not configure guest addressing; choose Cloud-Init, DHCP or explicit
Guest Agent operations. Migration visibility and node handle freshness remain
application concerns. No VM restart or guest command is implicit.

Permissions include SDN.Audit/SDN.Allocate at native zone/VNet/controller paths;
static routes additionally require Sys.Modify on affected nodes. Zone config
reads in this revision require SDN.Allocate. Native arrays have no pagination,
so large configurations remain subject to the existing HTTP response limit.
No live network isolation/integration certification or performance claim is made.

## Explicit native SDN configuration locking

```js
const lock = await client.sdn.acquireLock({ allowPending: false, signal });
try {
  await client.sdn.zones.create(
    { id: "private", type: "simple" },
    { lockToken: lock.token, signal },
  );
  await client.sdn.apply({ lockToken: lock.token, releaseLock: false, signal });
} finally {
  await lock.release();
}
```

The pinned native API exposes POST /cluster/sdn/lock, DELETE on that path,
lock-token on configuration mutations and release-lock on apply/rollback.
Acquisition refuses existing pending changes unless allowPending is explicit.
The native UUID control token is a concurrency guard, not an API authentication
credential; native SDN.Allocate authorization remains required. There is no
verified expiry, lease renewal, principal binding or lock-status endpoint. The
lock persists until release/apply/rollback or explicit administrative recovery.
Client close does not issue hidden release writes. fromLockToken restores known
control state without acquiring/checking ownership. toJSON excludes the token.

Use lockToken on zone/controller/VNet/subnet/IPAM configuration writes. Native
apply/rollback defaults release-lock to true; releaseLock:false retains it.
IP mappings and firewall/host mutations are separate APIs, not covered by this lock.
The native implementation accepts a token when no lock exists, so a stored token
is not proof that a lock remains held. External force release and non-cooperating
actors still require application coordination. No isolated transaction is claimed.

Native DELETE parsing accepts only query parameters, so release/delete send the
SDN control token using that verified native contract. Authentication credentials
remain headers/cookies; the SDK does not log URLs or control tokens. Applications
must redact lock-token in proxy/server request logs. No invented DELETE body or
automatic force release is used. forceReleaseLock is explicit administrative
recovery and can break another actor's coordination; never invoke it implicitly.
Unknown acquisition outcomes can leave a persisted lock without a received token:
do not retry blindly; an authorized operator must reconcile/recover it explicitly.

## Explicit apply observations

```js
const parent = await client.sdn.apply();
await parent.wait();
const evidence = await client.sdn.verifyApply(parent, {
  nodes: ["pve01", "pve02"],
  zones: ["private"],
  signal,
});
```

verifyApply reads parent status, one bounded parent log page and current selected
node zone states sequentially. The source prints NODE: reloading network config
before attempting each reload, so attemptedNodes means attempts, not worker
success. attemptsComplete is false for nonterminal/incomplete/unavailable logs.
The API discards child UPIDs/results: workerResult remains unknown and no unrelated
task history is correlated. A successful parent is never cluster deployment proof.

Current node states distinguish available, pending, error, unknown and unavailable
observations, including missing expected zones and safe error categories. partial
indicates mixed current availability, not a verified historical deployment outcome.
Native status checks current generated configuration version and interface state,
but exposes no exact parent-generation correlation. Concurrent applies can change
what is observed. No hidden polling starts; repeat explicitly or use application
policy. At most 128 nodes are observed per call. Without nodes, verified parent
attempts select observations; large clusters should pass explicit node subsets.
No node discovery or unbounded task-history search is performed.
