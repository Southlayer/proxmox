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
never disabled by the harness. The current suite reads version, nodes, QEMU/LXC
discovery, node status and RRD. Failures always close the owned client.

This initial harness does not execute mutating scenarios. Provisioning/cloning,
CPU/RAM changes, resize, Cloud-Init, Guest Agent writes, consoles, networking/SDN,
firewall, backup/restore, HA, replication, Ceph and certificate replacement require
an additional dedicated destructive-lab profile. That profile remains outstanding;
no placeholder skipped tests claim coverage. Before implementing it, require a
dedicated test pool, disjoint VMID range, explicit storage/template identifiers,
resource ownership markers, an operation journal and an administrator-reviewed
cleanup manifest. Never discover arbitrary resources and delete them as rollback.
HA/replication/Ceph tests additionally need isolated topology, quorum and recoverable
storage. Backup success requires a separate restore and integrity check.

No live test was authorized or executed in this session. A default skipped test
is a safety check, not evidence of live compatibility or operational safety.
