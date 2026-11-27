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

## Node availability and content

```ts
const storage = client.nodes.get("pve01").storage.get("local-lvm");
const status = await storage.status();
console.log(status.totalBytes, status.usedBytes, status.availableBytes);
const volumes = await storage.content.list({ content: "images", vmid: 103 });
```

Node lists expose optional enabled/active/shared evidence and raw backend metadata.
Missing capacity is left undefined. Thin provisioning, compression and backend
allocation semantics mean available bytes are not a guarantee of physical space.
Content listing has native content/VMID filters and no pagination; the configured
HTTP response limit still applies. Approximate bytes remain separate from exact
bytes. Native PBS verification metadata is preserved, not rerun or certified.

`content.get(qualifiedVolumeId)` creates an inert handle, requiring the same
storage owner. `.info()` reads full notes/protection and remote backing paths;
these paths are never read on the SDK host. `.update({ notes, protected })` changes
native attributes explicitly, with backend-specific protection support.

`content.allocate({ filename, vmid, size, format })` allocates an image and returns
a **volume ID**, not a task. Sizes follow the native integer KiB, M=MiB, G=GiB
syntax. It does not attach a disk to a guest. Use existing QEMU disk resources for
attach/import-from/move operations.

**Destructive:** `volume.delete({ destroy: true })` requests irreversible native
volume removal and returns a task. Optional `delay: 1..30` asks the server to wait
that many seconds and can return null after confirmed completion. It never scans
or removes unused/orphaned volumes automatically. Native protection remains in
force; local cancellation does not undo deletion.

The pinned storage copy endpoint is explicitly labelled experimental/do-not-use
by upstream and is not exposed as a supported typed operation. No generic volume
import endpoint is invented; existing QEMU `import-from` remains the supported
verified disk import mechanism. Unsupported raw operations are caller-controlled.

## Explicit content transfer

```ts
const local = client.nodes.get("pve01").storage.get("local");
const upload = await local.content.upload({
  path: "./images/debian.iso", // Trusted SDK-host path, never a tenant-supplied path.
  filename: "debian.iso",
  content: "iso",
  maxBytes: 8 * 1024 ** 3,
});
await upload.wait();
const download = await local.content.download({
  url: trustedIsoUrl,
  filename: "debian.iso",
  content: "iso",
  checksumAlgorithm: "sha256",
  checksum: expectedSha256,
});
await download.wait();
```

Uploads use the existing authenticated HTTPS pool and a one-shot multipart stream
with backpressure and 64 KiB file buffers. The total file limit defaults to 16 GiB
and can be explicitly changed. Exact Content-Length is enforced; changing a file
during transfer may produce an ambiguous write. Input files must be regular,
nonempty files and remain application-controlled. No automatic retry is performed. **Native upload unconditionally overwrites an
existing destination filename.** The SDK therefore requires `overwrite: true` as
an explicit acknowledgement, even when the caller expects a new filename. There
is no atomic native no-clobber upload option; a preflight listing cannot eliminate
that race. Native filename normalization remains authoritative.

The client HTTP deadline includes upload and response consumption. Configure
`timeoutMs` appropriately for large files; the returned task then tracks native
remote processing separately. Local cancellation/shutdown releases local transfer
resources but cannot undo remote work. The response-size limit remains unchanged.

The native endpoint accepts `iso`, `vztmpl` and `import` with verified file extensions,
**not snippets**. Use the existing Cloud-Init SnippetProvider for application-owned
snippet deployment. Import content upload does not attach or import a guest disk;
use QEMU disk operations afterwards. Checksums are verified remotely; prefer
SHA-256 or stronger. MD5/SHA1 compatibility is not a security guarantee.

URL downloads run on the Proxmox node, can access its network, and require native
network-access privileges in addition to Datastore.AllocateTemplate. URLs and
filenames must remain under trusted application control; HTTPS certificate
verification is explicitly retained. HTTP is supported by native contract but
provides no transport confidentiality. Never expose this API as an unrestricted
URL fetch proxy. Optional native decompression is explicit.

`content.availableTemplates()` reads the node appliance catalogue as open native
metadata; `content.downloadTemplate(name)` explicitly downloads one catalogue
entry to the selected storage. No LXC resource or independent template catalogue
service is introduced.
