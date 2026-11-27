# QEMU Guest Agent

The initial information slice exposes inert vm.agent handles and the /guest-agent
subpath. No installation, polling, VM start or guest command is implicit.

```js
const agent = client.nodes.get("pve01").qemu.get(103).agent;
await agent.ping();
const capabilities = await agent.capabilities();
const os = await agent.osInfo();
const hostname = await agent.hostname();
const interfaces = await agent.networkInterfaces();
const filesystems = await agent.filesystems();
```

Native API results retain their data.result wrapper after HTTP envelope unwrapping.
Capabilities are read on demand, without a persistent cache. Optional OS/NIC/FS
properties remain undefined; unknown properties survive through raw. These methods
require VM.GuestAgent.Audit or VM.GuestAgent.Unrestricted in the pinned schema.
Older PVE ACLs may differ; no live version/OS is certified.

Authentication, permission, connection, cancellation and shutdown errors preserve
the existing safe hierarchy. Generic API failures cannot reliably distinguish
an unconfigured agent, stopped VM, unsupported command or unavailable service:
the transport deliberately omits remote text that can contain secrets. No specific
cause is fabricated. Ping success establishes communication only, not guest OS,
application or Cloud-Init initialization.

This is an incremental Phase 5 slice. Readiness/process monitoring, other guest
information, files and administrative operations remain unimplemented. Phase 5
is not complete and Phase 6 must not start until its checkpoint passes.
