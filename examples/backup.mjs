import { ProxmoxClient, auth } from "@southlayer/proxmox";
import { backupProgress } from "@southlayer/proxmox/backups";

// Explicit opt-in: this allocates a real native backup. It never enables pruning.
if (process.env.PVE_RUN_BACKUP !== "1") {
  throw new Error(
    "Set PVE_RUN_BACKUP=1 only for an authorized backup environment.",
  );
}
const client = new ProxmoxClient({
  endpoint: process.env.PVE_ENDPOINT,
  auth: auth.token({
    id: process.env.PVE_TOKEN_ID,
    secret: process.env.PVE_TOKEN_SECRET,
  }),
});
try {
  const vm = client.nodes
    .get(process.env.PVE_NODE)
    .qemu.get(Number(process.env.PVE_VMID));
  const task = await vm.backup.create({
    storage: process.env.PVE_BACKUP_STORAGE,
    mode: "snapshot",
    compression: "zstd",
    pruneAfterBackup: false,
  });
  if (task) {
    await task.wait({
      parser: backupProgress,
      /** Logs only normalized numeric lifecycle evidence, never native command output or credentials. */
      onProgress(progress) {
        console.log({
          status: progress.status,
          phase: progress.phase,
          phasePercent: progress.phasePercent,
        });
      },
    });
  } else {
    console.log("No native backup task was started on the requesting node.");
  }
} finally {
  await client.close();
}
