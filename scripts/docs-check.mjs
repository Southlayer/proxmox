import { readFileSync, readdirSync } from "node:fs";
import { checkDocumentation } from "./documentation.mjs";

/**
 * Checks authored source and script declarations recursively.
 * @param directory - Repository-local source tree.
 * @returns Missing documentation diagnostics, without requiring imports or runtime I/O from source.
 */
function checkDirectory(directory) {
  const diagnostics = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) {
      diagnostics.push(...checkDirectory(path));
    } else if (/\.(ts|mjs)$/.test(path)) {
      diagnostics.push(...checkDocumentation(readFileSync(path, "utf8"), path));
    }
  }
  return diagnostics;
}

const diagnostics = ["src", "scripts", "tests", "examples"].flatMap(
  checkDirectory,
);
if (diagnostics.length > 0) {
  process.stderr.write(diagnostics.join("\n") + "\n");
  process.exitCode = 1;
} else {
  process.stdout.write("All authored declarations have JSDoc summaries.\n");
}
