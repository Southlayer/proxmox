import { ProxmoxClient, auth } from "../dist/index.js";

if (
  !process.env.PVE_ENDPOINT ||
  !process.env.PVE_TOKEN_ID ||
  !process.env.PVE_TOKEN_SECRET ||
  !process.env.PVE_NODE ||
  !process.env.PVE_VMID
) {
  throw new Error(
    "Supply explicit authorized PVE_ENDPOINT, PVE_TOKEN_ID, PVE_TOKEN_SECRET, PVE_NODE and PVE_VMID.",
  );
}
const proxmox = new ProxmoxClient({
  endpoint: process.env.PVE_ENDPOINT,
  auth: auth.token({
    id: process.env.PVE_TOKEN_ID,
    secret: process.env.PVE_TOKEN_SECRET,
  }),
});
try {
  const vm = proxmox.nodes
    .get(process.env.PVE_NODE)
    .qemu.get(Number(process.env.PVE_VMID));
  const current = await vm.metrics.current();
  console.log({ cpu: current.cpu, memory: current.memory });
  const history = await vm.metrics.history({
    timeframe: "hour",
    cf: "AVERAGE",
  });
  console.log(history);
  // Sampling is explicit; early break cancels local sampling without stopping the VM.
  let samples = 0;
  for await (const sample of vm.metrics.watch({
    interval: 2000,
    signal: AbortSignal.timeout(15000),
  })) {
    console.log(
      sample.network.bytesInPerSecond,
      sample.disk.readBytesPerSecond,
    );
    samples += 1;
    if (samples === 3) {
      break;
    }
  }
  // Placement reads a snapshot; applications own atomic reservations and provisioning.
  console.log(
    await proxmox.placement.find({
      cores: 4,
      memory: 16384,
      storage: "100GiB",
      strategy: "least-utilized",
      includeRejected: true,
    }),
  );
} finally {
  await proxmox.close();
}
