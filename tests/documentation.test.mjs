import { test } from "node:test";
import assert from "node:assert/strict";
import { checkDocumentation } from "../scripts/documentation.mjs";

// A single unrelated comment must not mask missing function/type/member documentation.
test("documentation guard checks individual declarations and private methods", () => {
  const source = `
/** One documented export. */
export const identity = 'fixture';
export interface Options { value: string; }
export type Name = string;
class Example {
  constructor() {}
  private helper() {}
  get value() { return 1; }
}
function helper() {}
const arrow = () => 1;
`;
  const diagnostics = checkDocumentation(source);
  assert.equal(diagnostics.length, 9);
  assert.ok(diagnostics.some((message) => message.includes("Constructor")));
  assert.ok(
    diagnostics.some((message) => message.includes("MethodDeclaration")),
  );
});

// Barrels and ordinary local values need no invented declaration comments.
test("documentation guard accepts barrels and documented helpers", () => {
  const source = `
export { value } from './value.js';
/** Parses a fixture. */
function parse() { const value = 1; return value; }
/** Public settings. */
interface Settings {
  /** Count to apply. */
  count: number;
}
`;
  assert.deepEqual(checkDocumentation(source), []);
});

// Tags without summaries and any types must fail independently.
test("documentation guard rejects empty summaries and explicit any", () => {
  assert.equal(
    checkDocumentation(
      "/** @param value - Input. */ function parse(value: any) {}",
    ).length,
    2,
  );
  assert.equal(checkDocumentation("const description = 'any';").length, 0);
});
