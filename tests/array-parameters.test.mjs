import { test } from "node:test";
import assert from "node:assert/strict";
import { prepareRequest, serializeParameters } from "../dist/core/request.js";

// The pinned PVE HTTP parser preserves repeated keys as ordered arrays.
test("native arrays use repeated form keys and defensive request snapshots", () => {
  const command = ["/bin/echo", "a b", "x&y", ""];
  const request = prepareRequest({
    method: "POST",
    path: [],
    parameters: { command, zero: 0, enabled: false },
  });
  command[0] = "changed";
  const form = new URLSearchParams(serializeParameters(request));
  assert.deepEqual(form.getAll("command"), ["/bin/echo", "a b", "x&y", ""]);
  assert.equal(form.get("zero"), "0");
  assert.equal(form.get("enabled"), "0");
  for (const value of [[], [1], [null], [["nested"]], {}]) {
    assert.throws(
      () =>
        serializeParameters({ method: "POST", parameters: { command: value } }),
      { code: "validation" },
    );
  }
  assert.throws(
    () =>
      serializeParameters({
        method: "GET",
        parameters: { password: ["secret"] },
      }),
    { code: "validation" },
  );
});
