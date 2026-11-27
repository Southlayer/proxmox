# Storage

`client.storage` manages cluster-wide definitions. `client.storage.get(id)` is
an inert handle; `.config()` reads settings and the configuration digest.

```ts
await client.storage.create({
  id: "backup",
  type: "pbs",
  server: "pbs.example.com",
  datastore: "production",
  username: "automation@pbs!pve",
  password: pbsTokenSecret,
  content: ["backup"],
});
const storage = client.storage.get("backup");
const current = await storage.config();
await storage.update(
  { type: "pbs", disable: true },
  {
    digest: current.digest,
  },
);
```

Backend-specific typed settings cover directory, LVM, LVM-Thin, ZFS pools, NFS,
CIFS, RBD, CephFS, PBS and iSCSI. Fixed backend fields cannot be changed through
`update`; unsupported plugin options remain available through `client.raw`.
No default credentials, content types or shared flags are invented.

Native plugin hooks may create directories, store credentials, mount or activate
storage. These effects occur only after an explicit mutation. Creation can fail
after registering the definition; inspect native state before resubmitting an
ambiguous write. Newer native responses may contain generated encryption keys;
treat returned `raw` configuration as sensitive. Nothing is logged automatically.

`definition.delete({ digest })` unregisters the definition and native ACLs;
it does not iterate over or delete stored volumes. Native plugin cleanup and
reference checks still apply. Never treat unregistering storage as a data wipe.

Permissions and exact pinned upstream revisions are recorded in
[compatibility](compatibility.md). These are local contract tests, not live
storage, mount, PBS or recovery verification.
