import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const directory = mkdtempSync(join(tmpdir(), "pvekit-consumer-"));
const packed = JSON.parse(
  execFileSync("npm", ["pack", "--json", "--pack-destination", directory], {
    encoding: "utf8",
  }),
);
for (const file of packed[0].files) {
  assert.notEqual(
    file.path.split("/").at(-1),
    "AGENTS.md",
    "Local agent instructions must not ship.",
  );
  assert.ok(
    !/(^|\/)(\.env|\.idea|tests|node_modules)(\/|$)|\.pem$|\.log$/.test(
      file.path,
    ),
    `Unexpected package entry: ${file.path}`,
  );
}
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
  `import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { ProxmoxClient, auth, ProxmoxError, ProxmoxValidationError } from '@southlayer/proxmox';
const commonjs = createRequire(import.meta.url)('@southlayer/proxmox');
assert.equal(commonjs.ProxmoxClient, ProxmoxClient);
assert.equal(commonjs.ProxmoxError, ProxmoxError);
assert.equal(commonjs.ProxmoxValidationError, ProxmoxValidationError);
assert.throws(() => auth.token({ id: 'invalid', secret: 'fixture' }), ProxmoxValidationError);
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
  `import { ProxmoxClient, auth, ProxmoxValidationError, type Transport, type ApiPath } from '@southlayer/proxmox';
const path: ApiPath = '/version';
const client = new ProxmoxClient({
  endpoint: 'https://example.invalid',
  auth: auth.ticket({ticket:'fixture'})
});
const response: Promise<unknown> = client.raw.get(path);
// This is a compile-only consumer; no request runs.
void client.close();
`,
);
writeFileSync(
  join(directory, "consumer.cts"),
  `import sdk = require('@southlayer/proxmox');
const authentication: sdk.Authentication = sdk.auth.token({ id: 'sdk@pve!fixture', secret: 'fixture' });
const path: sdk.ApiPath = ['version'];
`,
);
for (const file of ["consumer.mjs", "consumer.cjs"]) {
  execFileSync(process.execPath, [join(directory, file)]);
}
execFileSync(
  process.execPath,
  [
    resolve("node_modules/typescript/bin/tsc"),
    "--strict",
    "--ignoreConfig",
    "--noEmit",
    "--module",
    "NodeNext",
    "--target",
    "ES2024",
    join(directory, "consumer.mts"),
    join(directory, "consumer.cts"),
  ],
  { cwd: directory, stdio: "inherit" },
);
const installedRoot = join(directory, "node_modules/@southlayer/proxmox");
const metadata = JSON.parse(
  readFileSync(join(installedRoot, "package.json"), "utf8"),
);
assert.equal(metadata.version, "0.1.0");
assert.equal(metadata.private, true);
assert.deepEqual(metadata.dependencies ?? {}, {});
const clientDeclarations = readFileSync(
  join(installedRoot, "dist/core/client.d.ts"),
  "utf8",
);
assert.ok(clientDeclarations.includes("@param path"));
assert.ok(clientDeclarations.includes("@returns"));
const authDeclarations = readFileSync(
  join(installedRoot, "dist/auth/credentials.d.ts"),
  "utf8",
);
assert.ok(authDeclarations.includes("@example"));
console.log(
  `Packed ESM, CommonJS and TypeScript consumers passed in ${directory}`,
);
