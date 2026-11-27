import { ProxmoxClient, auth } from '../dist/index.js';

if (!process.env.PVE_ENDPOINT || !process.env.PVE_TOKEN_ID || !process.env.PVE_TOKEN_SECRET) {
  throw new Error('Set PVE_ENDPOINT, PVE_TOKEN_ID and PVE_TOKEN_SECRET.');
}
const client = new ProxmoxClient({ endpoint: process.env.PVE_ENDPOINT, auth: auth.token({ id: process.env.PVE_TOKEN_ID, secret: process.env.PVE_TOKEN_SECRET }) });
try { console.log(await client.version()); } finally { await client.close(); }
