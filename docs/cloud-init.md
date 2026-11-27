# Cloud-Init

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
