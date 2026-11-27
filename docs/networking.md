# Host and guest networking

**Applying host network changes can disconnect the management interface and make
the node unreachable. Arrange out-of-band access and recovery first.** The SDK
never automatically creates/applies host networking or restarts network services.

```js
const network = client.nodes.get("pve01").network;
const interfaces = await network.list();
const pending = await network.pending();
const bridge = network.get("vmbr1"); // lazy, no network request
// Explicit administrative mutation, staged only:
await network.create({
  iface: "vmbr1",
  type: "bridge",
  bridge_ports: [],
  cidr: "192.0.2.10/24",
  cidr6: "2001:db8::10/64",
  autostart: true,
});
// Only after operator review and with recovery access:
await (await network.apply()).wait();
```

Native configuration supports Linux bridges, bonds, VLANs, physical/alias devices
and OVS bridges/bonds/ports, IPv4/IPv6 CIDRs and gateways, MTU, bridge VLAN ranges,
bond modes/hash policy, and explicit forwarding/VRF references. CIDRs here are
host addresses, not required to be network addresses. Native ifupdown2 and OVS
availability remains authoritative. No package installation or fallback occurs.

get(iface).config/update/delete and collection create are explicit desired
configuration operations. Native type is required for updates. The SDK never
changes unrelated interfaces. pending preserves native changes envelope metadata;
there is no invented per-interface transaction/digest or rollback plan. This
upstream API exposes no digest. Coordinate all node network writers externally.
revertPending explicitly discards the node's entire shared pending configuration,
including changes by other callers. It does not undo already applied networking.

Host configuration writes are synchronous null responses; explicit apply returns
the existing UPID task abstraction. An interrupted apply/write may have an unknown
remote outcome; reconcile through configuration, node reachability and task status
before retrying. Local cancellation cannot undo a host reload. No retry is implicit.
Reads use Sys.Audit where required; mutations/apply/revert require Sys.Modify on
/nodes/{node}. Listing is ACL filtered and does not expose native pagination.

Existing QEMU NIC management already supports bridge/VNet attachment, MAC, VLAN,
firewall, MTU, rate limits, link state and VirtIO queues with occupied-slot/digest
guards. Use vm.interfaces instead of a second network API. NIC attachment does
not configure the guest OS or guarantee security isolation; choose explicit
Cloud-Init, DHCP or Guest Agent operations as appropriate. See sdn.md/firewall.md.

Native schemas and mock/local tests do not certify a live network, supported
switch/backend configuration or management connectivity. No live reload was run.
