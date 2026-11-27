import { ProxmoxClient, auth } from "../dist/index.js";

if (!process.env.PVE_ENDPOINT || !process.env.PVE_TOKEN_ID || !process.env.PVE_TOKEN_SECRET) {
  throw new Error("Set PVE_ENDPOINT, PVE_TOKEN_ID and PVE_TOKEN_SECRET.");
}
const proxmox = new ProxmoxClient({
  endpoint: process.env.PVE_ENDPOINT,
  auth: auth.token({ id: process.env.PVE_TOKEN_ID, secret: process.env.PVE_TOKEN_SECRET }),
});
try {
  console.log(await proxmox.version());
  console.log(await proxmox.cluster.status());
  console.log(await proxmox.cluster.guests());
  console.log(await proxmox.cluster.nextVmid());
  const nodes = await proxmox.nodes.list();
  for (const node of nodes) {
    console.log(node.node, node.status);
  }
  // Sys.Audit is required for explicit per-host status reads.
  if (process.env.PVE_NODE) {
    console.log(await proxmox.nodes.get(process.env.PVE_NODE).status());
  }
} finally {
  await proxmox.close();
}
