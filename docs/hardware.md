# PCI and USB passthrough

```ts
const node = client.nodes.get("pve01");
const devices = await node.devices.pci();
const usb = await node.devices.usb();
const mediatedTypes = await node.devices.mediated("0000:01:00.0");
const mappings = await client.hardware.pci.list({ "check-node": "pve01" });
await node.qemu
  .get(100)
  .passthrough.attachPCI(0, { mapping: "gpu", pcie: true });
```

Existing node.hardware() remains the CPU metadata method. New node.devices exposes
PCI, USB and mediated types. Cluster hardware.pci/usb expose native logical mapping
list/info/create/configure/delete. Mapping entries are native per-node compounds
encoded as repeated map keys; optional digest protects updates. A mapping is a
definition, not a hardware reservation. Native checks validate expected identity,
IOMMU groups and current node availability. Reads are ACL-filtered.

VMConfigBuilder.pci/usb and vm.passthrough.attachPCI/attachUSB share serializers.
Host and mapping are mutually exclusive. PCI slots are 0–15; USB 0–13 in the pinned
schema loop, with additional machine/OS restrictions upstream. Flags preserve
false. PCI supports pcie, rombar, x-vga and mdev; other options retain native
escape hatches. GPU flags are not proof of working GPU passthrough. PCIe generally
requires an appropriate Q35 guest machine; firmware/BIOS settings remain explicit.
Attachment checks for a vacant slot and uses its config digest. removePCI/removeUSB
detach the guest setting only; they never delete mappings or host hardware.

IOMMU, compatible hardware isolation, VFIO binding, firmware, drivers and adequate
host recovery access must be prepared independently. The SDK never changes kernel
parameters, blacklists drivers, binds devices, reboots hosts or implicitly restarts
guests. Device ownership conflicts remain native/application concerns. Direct
host devices restrict migration; mappings do not guarantee compatible hardware,
mediated availability or migration. HA recovery requires valid devices on eligible
nodes; unavailable resources can prevent recovery. Declaring live-migration-capable
is an explicit native policy assertion, not SDK verification. Never expose host
hardware assignment to unauthorized tenants.

PCI discovery requires Sys.Audit or Sys.Modify on /. USB discovery and mediated
mapping checks retain their native ACLs. Mapping writes require Mapping.Modify on
/mapping/{pci|usb}; mapping use and guest config also require their native resource
privileges. Guest updates can remain pending. No physical hardware, migration or
GPU/mediated interoperability test was performed.
