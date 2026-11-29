# Opt-in integration testing

Default unit tests never access a PVE deployment. The separate command is:

```sh
npm run build
node --test tests/integration/*.test.mjs
```

Without authorization this reports a skipped test and constructs no client.
For an explicitly authorized disposable lab, supply PVEKIT_INTEGRATION with value
`authorized-read-only`, PVEKIT_ENDPOINT (trusted HTTPS endpoint), PVEKIT_TOKEN_ID,
PVEKIT_TOKEN_SECRET and PVEKIT_NODE. Never commit credentials or print the shell
environment. Use the lab CA in the operating system trust store. Verification is
never disabled by the harness. The base suite reads version, nodes, QEMU/LXC
discovery, node status and RRD; additional suites below extend coverage. Failures always close the owned client.

Mutating profiles below require explicit disposable environment authorization.
Native feature/backend prerequisites remain authoritative; a successful backup
requires a separate restore/integrity drill. No automatic cleanup or production
resource discovery/deletion is performed.

No live test was authorized or executed in this session. A default skipped test
is a safety check, not evidence of live compatibility or operational safety.

## Infrastructure observations

The infrastructure.test suite adds node administration, storage, metrics and
read-only capacity planning. Optional PVEKIT_READ_FEATURES selects comma-separated
logs, access, hardware, certificates, sdn, firewall, ha, replication, ceph. These
are actual read scenarios with native privilege/backend prerequisites, not synthetic
passes. With the entire profile disabled, top-level suites are skipped before
client creation. A selected feature failure is a real failure, not auto-skipped.

## Disposable virtualization profile

The separate disposable.test suite requires both:
PVEKIT_INTEGRATION=authorized-disposable and
PVEKIT_ALLOW_MUTATIONS=I_AUTHORIZE_DISPOSABLE_RESOURCE_CREATION.
Also set the trusted PVEKIT_LAB_FIXTURE JSON path and a new PVEKIT_LAB_JOURNAL path.
Credentials use the same secret environment inputs as read-only testing.
The fixture is bounded to 64 KiB and requires disposable=true, a dedicated empty
pvekit-test-* pool, storage, exactly four unique vacant target vmids, a separate
qemuTemplate ID and qualified lxcTemplate volume. Existing resources are never
selected for destructive cleanup. Native no-overwrite allocation remains the
final race protection; ACL-filtered absence does not reserve an ID.

The suite clones the supplied QEMU template, changes CPU/RAM and grows its configured
boot disk by 1 GiB; creates/clones LXC, changes memory and snapshots/rolls back;
starts the cloned VM; reads current/history/sample metrics and placement. Optional
features selects access, cloud-init, guest-agent, console, backup-restore, ha, replication,
network, firewall, sdn, sdn-apply, ceph and certificates.
Backup requires backupStorage and uses no pruning/overwrite; replication requires
replicationTarget with compatible native volumes. The template must contain the
required boot disk, Cloud-Init drive and guest agent for selected scenarios.
Each selected feature runs real native operations; failures are retained as failures.

A mode-0600, exclusively created journal records only non-secret submission identity
before writes, including ambiguous outcomes. There is no automatic destructive
rollback or cleanup: resources, backups, HA/replication definitions and journal stay
for explicit administrator reconciliation. Do not rerun against the same target IDs
without review. Successful tasks do not certify guest readiness, failover completion,
replication synchronization or backup integrity. Separate recovery drills remain
necessary. Network configuration additionally requires a dedicated bridge. Firewall testing
adds a disabled rule only to the newly created guest. SDN definitions/apply, Ceph
pool creation and certificate replacement require isolatedCluster=true. Certificate
replacement also requires allowManagementCertificateReplacement=true and trusted
local certificateChain/certificateKey paths; restartProxy=true is a separate
explicit pveproxy restart choice. The harness never installs those certificates
into trust automatically. Files are regular-file/byte bounded and never logged.
Ceph creates only a new named replicated pool; it never initializes OSDs or devices.
Backup restore selects only the unique archive absent from the pre-backup listing.
Access testing creates isolated user/group/role/ACL/token identities, verifies
privilege-separated token access, revokes the token and checks subsequent failure.

CA ordering, physical device destruction, cluster membership changes and complete
packet-flow/failure-isolation/recovery drills remain manual explicitly authorized
procedures; no automated profile claims live certification of these behaviors.

No live profile was authorized or run during implementation. Default-disabled harness
validation checks authorization/fixture safeguards and reports skipped live suites.

## Feature-freeze read profiles

`PVEKIT_READ_FEATURES` additionally accepts `catalogs`, `routing`, `notifications`,
`metric-servers`, `detailed-topology` and `events`. All are explicit read-only
profiles; no notification is sent and no route or metric destination is applied.
Catalogs use the configured node. Routing inspects at most ten lists/maps per
family. Detailed topology requests existing verified native families and reports
missing privileges as partial graph warnings; it also exercises region-qualified
Fleet metrics and inventories. The event profile waits at most fifteen seconds
for an inferred transition and verifies local cleanup; an unchanged baseline
legitimately yields no event. These profiles require the same explicit lab
credentials/authorization as other reads and were not executed against live hosts.

Unit/contract fixtures exercise provisioning reconciliation, plan identity/digests,
Fleet outages/exclusions, advanced reservations, topology and events deterministically.
The opt-in disposable profile performs the underlying native writes on isolated
IDs. Neither mocked workflows nor default-skipped profiles establish successful
live failover, routing convergence or production release qualification.
