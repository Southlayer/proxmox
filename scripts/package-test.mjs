import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const directory = mkdtempSync(join(tmpdir(), "pvekit-consumer-"));
const packed = JSON.parse(
  execFileSync("npm", ["pack", "--json", "--pack-destination", directory], {
    encoding: "utf8",
  }),
);
execFileSync("npm", [
  "install",
  "--ignore-scripts",
  "--no-audit",
  "--prefix",
  directory,
  join(directory, packed[0].filename),
]);
writeFileSync(
  join(directory, "consumer.mjs"),
  `import { ProxmoxClient, auth } from '@southlayer/proxmox';
if (typeof ProxmoxClient !== 'function' || !auth.token) {
  throw Error('Missing exports');
}
`,
);
writeFileSync(
  join(directory, "consumer.cjs"),
  `const { ProxmoxClient, auth } = require('@southlayer/proxmox');
if (typeof ProxmoxClient !== 'function' || !auth.token) {
  throw Error('Missing exports');
}
`,
);
writeFileSync(
  join(directory, "consumer.mts"),
  `import { ProxmoxClient, auth, type Transport } from '@southlayer/proxmox';
const client = new ProxmoxClient({
  endpoint: 'https://example.invalid',
  auth: auth.ticket({ticket:'fixture'})
});
void client.close();
`,
);
for (const file of ["consumer.mjs", "consumer.cjs"]) {
  execFileSync(process.execPath, [join(directory, file)]);
}
execFileSync(
  resolve("node_modules/.bin/tsc"),
  [
    "--strict",
    "--ignoreConfig",
    "--noEmit",
    "--module",
    "NodeNext",
    "--target",
    "ES2024",
    join(directory, "consumer.mts"),
  ],
  { cwd: directory, stdio: "inherit" },
);
console.log(
  `Packed ESM, CommonJS and TypeScript consumers passed in ${directory}`,
);
