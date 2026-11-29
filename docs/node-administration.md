# Native node and cluster administration

```ts
const node = client.nodes.get("pve01");
const status = await node.status(); // CPU topology and host memory, native bytes.
const services = await node.system.services.list();
const clock = await node.system.time();
const updates = await node.system.updates(); // Read only; no apt refresh/install.
const journal = await node.system.journal({
  lastentries: 100,
  structured: true,
});
```

Existing node.status/hardware and cluster.status remain compatible. New
cluster.membership/configuration read Corosync nodes and totem settings; quorum
observations remain in cluster.status. Do not infer quorum health from configuration
alone. Standalone nodes may not have Corosync configuration; native errors remain.

node.system separates explicit host administration from guest resources. It exposes
DNS read/configure, time/timezone, service list/state/action, package-update and
repository information, subscription observations, capability index, bounded syslog
and finite journal reads. Logs/subscription data are sensitive caller-owned data;
the SDK never automatically logs them. No package refresh, upgrade, subscription
activation, repository mutation or arbitrary shell command is hidden in a read.
DNS updates can trigger native postfix restart; timezone writes do not set arbitrary
system wall time. Capability index presence does not certify CPU/migration support.

Service actions accept only native start/stop/restart/reload and return UPID tasks.
Native managed-service restrictions remain enforced. Host power explicitly requires
power("reboot"|"shutdown", { confirm: true }); response is synchronous null, not a
trackable task or proof of reboot. Both service and host power changes can interrupt
management and guest workloads. No automatic waiting, retry, rollback or failover.

Sys.Audit is required for status/DNS/services/repository observations; Sys.Modify
for service/DNS/timezone changes; Sys.PowerMgmt for power; Sys.Syslog for logs.
Subscription information follows native authenticated permissions. Syslog defaults
to 100 lines, caps explicit limits at 10000. Journal defaults to tail 100 when no
range is selected; native cursor/range conflicts fail before requests. JSON/gzip
downloads use the owned transport's input/output byte caps, deadlines and trust.
No native follow loop is started. Read another finite page explicitly.

Cluster creation, joining and member removal were evaluated against pinned
ClusterConfig source. They have destructive connectivity/quorum prerequisites and
require a separate reviewed disposable-cluster scenario before a high-level wrapper
is exposed. Raw access remains available; no claim of typed support or automated
membership repair is made. No host power, service mutation, cluster membership
change or live administration test ran in this session.
