import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { format } from "prettier";
import {
  checkDocumentationLinks,
  renderSummary,
} from "./documentation-site.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const config = JSON.parse(readFileSync(resolve(root, "typedoc.json"), "utf8"));
const metadata = JSON.parse(
  readFileSync(resolve(root, "package.json"), "utf8"),
);
const entryPoints = Object.values(metadata.exports).map((entry) =>
  entry.default.replace(/^\.\/dist\//, "src/").replace(/\.js$/, ".ts"),
);
// Fail on export drift instead of silently omitting a new package entry point.
if (
  JSON.stringify([...config.entryPoints].sort()) !==
  JSON.stringify(entryPoints.sort())
) {
  throw new Error(
    "TypeDoc entryPoints must match every public package export.",
  );
}
// TypeDoc's destructive output cleanup is confined to generated API pages.
if (config.out !== "docs/api") {
  throw new Error("TypeDoc output must remain docs/api.");
}
execFileSync(
  process.execPath,
  [resolve(root, "scripts/public-api-inventory.mjs")],
  { cwd: root, stdio: "inherit" },
);
execFileSync(
  process.execPath,
  [
    resolve(root, "node_modules/typedoc/bin/typedoc"),
    "--options",
    resolve(root, "typedoc.json"),
  ],
  { cwd: root, stdio: "inherit" },
);
const docs = resolve(root, "docs");
const summary = await format(renderSummary(docs), { parser: "markdown" });
writeFileSync(resolve(docs, "SUMMARY.md"), summary);
const diagnostics = checkDocumentationLinks(docs);
if (diagnostics.length > 0) {
  throw new Error(`Broken documentation links:\n${diagnostics.join("\n")}`);
}
console.log(
  "Generated API reference and complete GitBook navigation; local links verified.",
);
