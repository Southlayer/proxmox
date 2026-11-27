# Cloud-Init

Native username/password/SSH-key/upgrade and network/DNS changes first read desired
configuration. Existing custom user/network snippets that would mask those changes
cause a sanitized validation failure. Use configure(native, {replaceCustom:['user']})
or ['network'] explicitly to return that family to native generation. Other custom
families remain referenced and the update uses the observed digest. No snippet file
is deleted. Unaffected native fields do not require this ownership read.

Addressing configures existing guest NIC indexes; it does not create VM interfaces.
Generated cloud-config targets Cloud-Init guests; Cloudbase-Init/other guest-specific
behavior is not live-verified. Providers should record successful writes (or read
getConfig().raw.cicustom) for later application-owned cleanup. HTTP timeoutMs does
not govern an external adapter: pass a deadline signal and bound provider I/O.

Generated identities retain the default-user stanza for a selected non-root user.
Selecting root explicitly mirrors native disable_root:false behavior. Native
identity plus a custom users list must retain the default entry, otherwise the
builder rejects the combination. Unrelated disk slots cannot be detached through
cloudInit.detachDrive; identity and digest are verified before removal.
Provider/storage validation identifies snippetProvider/snippetStorage without
echoing values. A failed submitted snippet stage conservatively has unknown outcome.

## Builder and custom data

```js
import { CloudInitBuilder } from "@southlayer/proxmox/cloud-init";
const config = new CloudInitBuilder()
  .username("debian")
  .sshKey(publicKey)
  .network(0, {
    ipv4: { address: "192.0.2.100/24", gateway: "192.0.2.1" },
    ipv6: { mode: "auto" },
  })
  .dns(["1.1.1.1", "1.0.0.1"])
  .packages(["curl", "git"])
  .runCommand("systemctl", "enable", "docker")
  .writeFile("/etc/example.conf", {
    content: "enabled=true\n",
    permissions: "0644",
  })
  .loadScript("./scripts/setup.sh", { env: { DOMAIN: "example.test" } })
  .build();
const result = await vm.cloudInit.configure(config, {
  provider: applicationSnippetProvider,
  storage: "local",
  allowUserDataReplacement: true,
});
if (result) {
  await result.wait();
}
await vm.cloudInit.regenerate();
// Starting the VM is a separate explicit decision; guest success needs later verification.
```

Native-only snapshots need no provider. build/from copy nested data defensively;
setters mutate only the builder. extend merges native DNS/keys by first-seen value
and interfaces/snippet families by key, rejecting incompatible redefinitions.
Packages/SSH keys deduplicate, commands append in order, and users/files merge by
name/path only for identical duplicates or disjoint entries. Conflicting scalars,
files and unknown directives fail rather than silently overwrite. cloudConfig()
accepts bounded JSON-compatible data as an explicit guest directive escape hatch.

Generated exports use a JSON-compatible YAML subset with a #cloud-config header,
not a handwritten general YAML parser. Native username/public keys/explicit upgrade
policy are copied into generated user-data. Password plus generated/opaque custom
user-data is rejected; use native password configuration without custom user-data
or manage an explicitly complete custom identity policy externally. Custom user
deployment always requires replacement acknowledgement, including existing guest
settings not included in the new snapshot. No existing password is read and copied.

yaml()/loadYaml() accept a **complete opaque user-data document**, including its
Cloud-Init header. Bytes are preserved; arbitrary YAML is not parsed, schema-checked,
modified, concatenated or merged. Malformed YAML can therefore only be detected
by an external validator/guest. Opaque YAML cannot be combined with generated
directives, scripts or native identity/upgrade fields. Safe arbitrary YAML merging
would require a reviewed parser dependency and explicit owner approval; none was added.
networkData/metaData/vendorData similarly represent complete replacement documents.
Custom network-data cannot coexist with native addressing/DNS in one snapshot.
toYaml() returns complete user-data; toMime() wraps one document in a base64 MIME
part without merging YAML. toProxmox() exports native-only settings and rejects
undeployed payloads.

runCommand accepts an executable and literal argv, e.g. ('systemctl','enable','docker'),
not an implicitly parsed shell string. Generated commands/scripts execute in order
through a guest-only set -eu runner, stopping at the first nonzero exit. write_files
precedes runcmd according to Cloud-Init module stages; no order is promised against
unrelated guest modules. Scripts require a shebang; exact UTF-8 bytes/CRLF are kept,
so applications must supply guest-compatible interpreter paths and line endings.
Environment values are literal arguments, safely quoted only in the generated
guest runner. Nothing is executed on the SDK host.

loadScript/loadYaml are synchronous trusted-path operations: regular UTF-8 files,
no URL loading, at most 256 KiB, and no final symlink on platforms with O_NOFOLLOW.
Do not call them in hot server request paths. Server applications can perform
their own bounded asynchronous file read and pass the content to script()/yaml().
Snapshots/generated exports are also bounded to 256 KiB, with depth/node budgets;
base64/MIME expansion means usable input may be smaller. Error messages omit paths,
passwords, keys, scripts and provider causes. Applications must avoid logging configs.

## Snippet deployment and ownership

SnippetProvider is one optional write(request) interface. The application chooses
snippets-capable storage and implements exclusive/atomic writes with safe permissions,
trusted mount/SSH roots and migration-target visibility. Requests contain node,
storage, kind, a unique SDK basename, bounded content and cancellation/close signal.
Return exactly storage:snippets/name. No filesystem, SSH or SFTP adapter is bundled.

Deployment reads existing cicustom references, preserves unrelated families and
uses the config digest to prevent races. Uploads are sequential and never retried.
CloudInitDeploymentError exposes completed references and failure stage, omitting
provider exception text. A failed/cancelled write can exist without a returned
reference. Reconcile partial uploads before retrying. Cleanup is always application-
owned; the SDK never deletes uploads, shared references or unrelated files.
Cancellation releases local waiters; adapters must honor signals for their own I/O.
No successful configure/regenerate result proves first-boot or guest initialization.

## Provisioning workflow

This explicit write workflow assumes an application-verified bootable Cloud-Init
template with an attached Cloud-Init drive and an unused, externally coordinated
target VMID. It was not executed against a live cluster during SDK verification.

```js
const node = client.nodes.get("pve01");
await (
  await node.qemu.get(templateVmid).clone({ newid: targetVmid, full: true })
).wait();
const vm = node.qemu.get(targetVmid);
const settings = new CloudInitBuilder()
  .username("debian")
  .sshKey(publicKey)
  .network(0, {
    ipv4: { address: "192.0.2.100/24", gateway: "192.0.2.1" },
    ipv6: { mode: "auto" },
  })
  .dns(["1.1.1.1"])
  .build();
const configured = await vm.cloudInit.configure(settings);
if (configured) {
  await configured.wait();
}
await vm.cloudInit.regenerate();
await (await vm.start()).wait(); // hypervisor start is not guest initialization
```

For custom YAML, use a separate complete document rather than merging it:

```js
const custom = new CloudInitBuilder()
  .loadYaml("./cloud-init/user-data.yaml")
  .build();
const configured = await vm.cloudInit.configure(custom, {
  provider: applicationSnippetProvider,
  storage: "local",
  allowUserDataReplacement: true,
});
if (configured) {
  await configured.wait();
}
```

The application must validate arbitrary YAML externally and preserve all desired
identity directives inside that complete document. Existing remote snippets can
instead be referenced directly through native custom settings, with no provider.

## Native operations

Native configuration uses decoded inputs and the existing digest/task/error path:

```js
const cloud = vm.cloudInit; // inert
const result = await cloud.configure({
  username: "debian",
  sshKeys: [publicKey],
  dns: ["1.1.1.1"],
  networks: {
    0: {
      ipv4: { address: "192.0.2.100/24", gateway: "192.0.2.1" },
      ipv6: { mode: "auto" },
    },
  },
  type: "nocloud",
  upgrade: false,
});
if (result) {
  await result.wait();
}
await cloud.regenerate(); // synchronous native null response, no task
```

attachDrive('ide2','local-lvm') uses a vacant desired slot and digest. Detaching
retains the volume rather than force-deleting it. getConfig() reads active native
fields; pending() compares generated image values and pending settings. dump()
supports user/network/meta only and returns automatically generated text, not
custom snippet content. Dumped passwords may be masked; metadata can require
VM.Config.Cloudinit when a password is set. No API call proves guest initialization.

Existing snippets use custom:{user,network,meta,vendor} with storage:snippets/name
references. User replacement requires allowUserDataReplacement:true explicitly;
applications must ensure the referenced content preserves desired identities.
No snippet upload endpoint, SSH dependency, automatic VM start/reboot, image
regeneration, guest reinitialization or remote cleanup is implicit.

Passwords, keys, scripts and user-data may persist in guest disks, snippets,
snapshots and backups. Never print these configurations or pass tenant-controlled
paths. TLS, local cancellation and unknown write outcome semantics are unchanged.
Native operations require VM.Config.Cloudinit or VM.Audit; drive allocation also
needs disk/storage privileges. Contracts are pinned to the qemu-server revision in
compatibility.md. Live Proxmox and guest initialization are not verified.
