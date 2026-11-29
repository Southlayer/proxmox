// Compare a separately built historical checkout; no infrastructure access or source rewriting.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const root = process.cwd();
const baselineRoot = process.argv[2];
const metadata = JSON.parse(
  readFileSync(resolve(baselineRoot, "package.json")),
);
const current = JSON.parse(readFileSync("package.json"));
let exportsChecked = 0;
let membersChecked = 0;
for (const [name, target] of Object.entries(metadata.exports)) {
  if (!current.exports[name]) {
    throw new Error(`Removed entry point: ${name}`);
  }
  const previousModule = await import(
    pathToFileURL(resolve(baselineRoot, target.default))
  );
  const currentModule = await import(
    pathToFileURL(resolve(root, current.exports[name].default))
  );
  for (const [key, value] of Object.entries(previousModule)) {
    if (!(key in currentModule) || typeof value !== typeof currentModule[key]) {
      throw new Error(`Changed export ${name}:${key}`);
    }
    exportsChecked += 1;
    if (typeof value === "function" && value.prototype) {
      for (const member of Reflect.ownKeys(value.prototype)) {
        if (member === "constructor") {
          continue;
        }
        if (!Reflect.has(currentModule[key].prototype, member)) {
          throw new Error(`Removed member ${name}:${key}.${String(member)}`);
        }
        membersChecked += 1;
      }
    }
  }
}
console.log(
  JSON.stringify({
    baseline: baselineRoot,
    entryPoints: Object.keys(metadata.exports).length,
    exportsChecked,
    membersChecked,
    removed: 0,
  }),
);
