import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import {
  checkDocumentationLinks,
  markdownPages,
  renderSummary,
} from "../scripts/documentation-site.mjs";

/**
 * Creates a disposable documentation tree for navigation and link contracts.
 * @param context - Node test context responsible for cleanup.
 * @param pages - Relative Markdown paths mapped to content.
 * @returns Its documentation root, removed after the test finishes.
 */
function documentationTree(context, pages) {
  const root = mkdtempSync(join(tmpdir(), "pvekit-docs-"));
  // Each fixture is isolated; never remove repository documentation.
  context.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [path, content] of Object.entries(pages)) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  return root;
}

test("navigation includes every nested guide and API page exactly once", (context) => {
  const root = documentationTree(context, {
    "README.md": "# Docs",
    "SUMMARY.md": "old navigation",
    "guide.md": "# Guide",
    "nested/new guide.md": "# New guide",
    "api/README.md": "# API",
    "api/classes/Example.md": "# Class: Example",
  });
  const summary = renderSummary(root);
  assert.equal(summary, renderSummary(root));
  for (const target of [
    "README.md",
    "guide.md",
    "nested/new%20guide.md",
    "api/README.md",
    "api/classes/Example.md",
  ]) {
    assert.equal(summary.split(`](${target})`).length - 1, 1);
  }
  assert.ok(!summary.includes("](SUMMARY.md)"));
  assert.equal(markdownPages(root).length, 6);
  writeFileSync(join(root, "SUMMARY.md"), summary);
  assert.deepEqual(checkDocumentationLinks(root), []);
});

test("links validate fragments, duplicate headings, encoded names and reference definitions", (context) => {
  const root = documentationTree(context, {
    "README.md":
      "# Docs\n[guide](space%20guide.md#same-1)\n[ref][guide]\n[guide]: space%20guide.md#same\n[external](https://example.invalid/not-fetched)\n```md\n[ignored](missing.md)\n```",
    "space guide.md":
      '# Guide\n## Same\n## Same\n<a id="explicit"></a>\n[explicit](#explicit)',
  });
  assert.deepEqual(checkDocumentationLinks(root), []);
  writeFileSync(
    join(root, "README.md"),
    "[missing](absent.md)\n[bad](space%20guide.md#absent)",
  );
  const diagnostics = checkDocumentationLinks(root);
  assert.equal(diagnostics.length, 2);
  assert.match(diagnostics[0], /missing absent.md/);
  assert.match(diagnostics[1], /missing fragment/);
});

test("TypeDoc covers package exports and retains strict validation and output ownership", () => {
  const config = JSON.parse(readFileSync("typedoc.json", "utf8"));
  const metadata = JSON.parse(readFileSync("package.json", "utf8"));
  const sources = Object.values(metadata.exports).map((entry) =>
    entry.default.replace(/^\.\/dist\//, "src/").replace(/\.js$/, ".ts"),
  );
  assert.deepEqual([...config.entryPoints].sort(), sources.sort());
  assert.equal(config.out, "docs/api");
  assert.equal(config.treatWarningsAsErrors, true);
  assert.equal(config.excludeInternal, true);
  assert.equal(config.validation, undefined);
  assert.equal(config.intentionallyNotExported, undefined);
  assert.equal(metadata.dependencies, undefined);
});

test("generated reference exposes public contracts and hides composition constructors", () => {
  const base = "docs/api/@southlayer/proxmox";
  for (const [kind, name] of [
    ["interfaces", "NativeOptions"],
    ["interfaces", "NativeDeviceConfiguration"],
    ["interfaces", "SDNLockReference"],
    ["type-aliases", "PartialBackendSettings"],
    ["type-aliases", "BackupProgressEvidence"],
    ["type-aliases", "QemuProgressEvidence"],
  ]) {
    assert.ok(
      readFileSync(`${base}/${kind}/${name}.md`, "utf8").includes(name),
    );
  }
  for (const name of [
    "ProxmoxTask",
    "CloudInit",
    "Ceph",
    "Storage",
    "Firewall",
    "BackupJob",
  ]) {
    assert.ok(
      !readFileSync(`${base}/classes/${name}.md`, "utf8").includes(
        "## Constructors",
      ),
    );
  }
  assert.ok(
    readFileSync(`${base}/classes/ProxmoxClient.md`, "utf8").includes(
      "## Constructors",
    ),
  );
  assert.ok(
    readFileSync(`${base}/classes/VMConfigBuilder.md`, "utf8").includes(
      "## Constructors",
    ),
  );
  assert.deepEqual(checkDocumentationLinks(resolve("docs")), []);
});
