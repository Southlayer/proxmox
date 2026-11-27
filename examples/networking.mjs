import { ProxmoxClient, auth } from "@southlayer/proxmox";

// Explicit deployment inputs; this example performs discovery only, never applies changes.
const client = new ProxmoxClient({
  endpoint: process.env.PVE_ENDPOINT,
  auth: auth.token({ id: process.env.PVE_TOKEN_ID, secret: process.env.PVE_TOKEN_SECRET }),
});
try {
  const zones = await client.sdn.zones.list();
  const interfaces = await client.nodes.get(process.env.PVE_NODE).network.list();
  const rules = await client.firewall.rules.list();
  console.log({ zones: zones.length, interfaces: interfaces.length, rules: rules.length });
} finally {
  await client.close();
}
