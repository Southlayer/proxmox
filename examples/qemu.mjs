import { ProxmoxClient, auth } from "@southlayer/proxmox";

// Explicit deployment input; this example only reads status and pending configuration.
const client = new ProxmoxClient({ endpoint: process.env.PVE_ENDPOINT, auth: auth.token({ id: process.env.PVE_TOKEN_ID, secret: process.env.PVE_TOKEN_SECRET }) });
try {
  const vm = await client.qemu.find(Number(process.env.PVE_VMID));
  if (vm) {
    console.log(await vm.status());
    console.log(await vm.config.pending());
  }
} finally {
  await client.close();
}
