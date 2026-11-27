import { ProxmoxClient, auth } from "@southlayer/proxmox";

// Trusted deployment inputs; this example only reads status and backup metadata.
const client = new ProxmoxClient({
  endpoint: process.env.PVE_ENDPOINT,
  auth: auth.token({
    id: process.env.PVE_TOKEN_ID,
    secret: process.env.PVE_TOKEN_SECRET,
  }),
});
try {
  const storage = client.nodes
    .get(process.env.PVE_NODE)
    .storage.get(process.env.PVE_STORAGE);
  const status = await storage.status();
  const backups = await storage.content.list({ content: "backup" });
  console.log({
    totalBytes: status.totalBytes,
    availableBytes: status.availableBytes,
    backupCount: backups.length,
  });
} finally {
  await client.close();
}
