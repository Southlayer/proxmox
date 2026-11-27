import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";

/** Checks authored declarations for adjacent JSDoc without adding a parser dependency. */
function check(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) {
      check(path);
    } else if (path.endsWith(".ts")) {
      const source = readFileSync(path, "utf8");
      assert.ok(source.includes("/**"), `${path} requires documentation`);
      assert.ok(!/:\s*any\b/.test(source), `${path} must not use any`);
    }
  }
}
check("src");
