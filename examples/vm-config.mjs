import { VMConfigBuilder, cpu, memory, disk, nic } from "@southlayer/proxmox/qemu";

// This example is entirely local: it builds native config without submitting operations.
const preset = new VMConfigBuilder()
  .cpu(cpu.host(4))
  .memory(memory.gib(8))
  .disk(disk.scsi(0, { storage: "local-lvm", size: "40GiB", discard: true }))
  .interface(nic.virtio(0, { bridge: "vmbr0", firewall: true }))
  .bootOrder("scsi0", "net0")
  .guestAgent(true)
  .build();
const web = VMConfigBuilder.from(preset).name("web-01").tags("web").build();
console.log(web);
