import { ProxmoxClient, auth } from "@southlayer/proxmox";

// Read-only observation; this example never creates pools, modifies flags or touches devices.
const client = new ProxmoxClient({
  endpoint: process.env.PVE_ENDPOINT,
  auth: auth.token({
    id: process.env.PVE_TOKEN_ID,
    secret: process.env.PVE_TOKEN_SECRET,
  }),
});
try {
  const ceph = client.nodes.get(process.env.PVE_NODE).ceph;
  const status = await ceph.status();
  console.log({
    health: status.health,
    capacity: status.capacity,
    osds: status.osds,
  });
} finally {
  await client.close();
}
