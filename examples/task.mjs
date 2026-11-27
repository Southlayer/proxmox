import { ProxmoxClient, auth } from "../dist/index.js";

if (!process.env.PVE_ENDPOINT || !process.env.PVE_TOKEN_ID || !process.env.PVE_TOKEN_SECRET || !process.env.PVE_UPID) {
  throw new Error("Set PVE_ENDPOINT, PVE_TOKEN_ID, PVE_TOKEN_SECRET and PVE_UPID.");
}
const client = new ProxmoxClient({
  endpoint: process.env.PVE_ENDPOINT,
  auth: auth.token({ id: process.env.PVE_TOKEN_ID, secret: process.env.PVE_TOKEN_SECRET }),
});
try {
  const task = client.tasks.fromUPID(process.env.PVE_UPID);
  console.log(await task.status());
  const page = await task.logs({ offset: 0, limit: 50 });
  // Logs may be sensitive; this example prints pagination metadata only.
  console.log({ nextOffset: page.nextOffset, total: page.total });
  if (process.env.PVE_WAIT === "1") {
    console.log(await task.wait({ interval: 2000, timeout: 300_000 }));
  }
} finally {
  await client.close();
}
