# Ceph

`client.nodes.get('pve01').ceph` creates a lazy administration resource through a
requesting Proxmox node. Status describes the distributed Ceph cluster; that node
is not a cluster identity or a guarantee that every daemon runs locally.

```ts
const ceph = client.nodes.get("pve01").ceph;
const status = await ceph.status();
console.log(status.health, status.capacity, status.osds);
```

Missing health never becomes HEALTH_OK. FSID, health checks, quorum names,
active manager, PG/pool counts, PG state combinations, native capacity and I/O /
recovery metrics remain optional; unknown fields remain in raw. Native rates are
preserved with explicit units, not calculated from one observation. No recovery
percentage/ETA, background collector or health certification is invented.
`metrics()` and `placementGroups()` each explicitly read status once.

`releases()` discovers node-specific release installability. It does **not**
install packages. The pinned API's Ceph install action is an interactive console
command, not a dedicated package-install REST operation. No SSH, arbitrary CLI or
console workaround is introduced; installation requires operator-managed supported
repositories, operating system, architecture and release prerequisites.

`initialize({ publicNetwork, clusterNetwork, size, minSize })` explicitly requests
native initial configuration and symlink setup, with Cephx enabled. Ceph must
already be installed. Set size/minSize together to avoid mismatched defaults.
Native existing-global behavior preserves FSID/auth/defaults and may ignore new
options: initialization is not a supported reconfiguration or overwrite mechanism.
It returns null acknowledgement, not a fabricated task, quorum or healthy cluster.

`crush()` returns verified native CRUSH map **text**. `rules()` returns native rule
names. Complete CRUSH mutation/PG administration is not inferred from CLI commands.
`safety('osd', 3, 'destroy')` explicitly retrieves native heuristic safety evidence;
false is never converted to true. It is not an atomic reservation, cannot eliminate
races and must not replace operational review. Generic native errors do not safely
distinguish uninstalled, uninitialized and unhealthy Ceph from remote text alone.

Reads require Sys.Audit or Datastore.Audit on /; safety requires Sys.Audit;
initialization requires Sys.Modify. Exact revisions and endpoint contracts are in
[compatibility](compatibility.md). Tests use source-shaped mocks/local HTTPS only;
no live Ceph compatibility, data safety, quorum or production certification exists.
