import { ProxmoxClient, auth } from "@southlayer/proxmox";

// Explicit deployment input; this example only probes and reads guest information.
const client = new ProxmoxClient({
  endpoint: process.env.PVE_ENDPOINT,
  auth: auth.token({ id: process.env.PVE_TOKEN_ID, secret: process.env.PVE_TOKEN_SECRET }),
});
try {
  const agent = client.nodes.get(process.env.PVE_NODE).qemu.get(Number(process.env.PVE_VMID)).agent;
  await agent.waitUntilReady({ timeoutMs: 30000 });
  const info = await agent.osInfo();
  console.log({ os: info.name, version: info.version });
  // Execution is deliberately omitted: see docs/guest-agent.md for explicit provisioning.
} finally {
  await client.close();
}
