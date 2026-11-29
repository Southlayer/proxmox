import test from "node:test";
import assert from "node:assert/strict";
import {
  InfrastructureTopology,
  resourceTopology,
  topologyIdentity,
} from "../dist/index.js";
test("topology preserves cluster-qualified identity and observed dependency direction", () => {
  const graph = resourceTopology(
    "a",
    [{ id: "qemu/100", type: "qemu", node: "pve01", raw: {} }],
    100,
  );
  const host = topologyIdentity("a", "node", "node/pve01");
  assert.ok(graph.impact(host).some((node) => node.resource === "qemu/100"));
  assert.equal(graph.dependencies(host).length, 0);
  const json = graph.toJSON();
  json.nodes[0].cluster = "changed";
  assert.equal(graph.toJSON().nodes[0].cluster, "a");
  assert.notEqual(
    topologyIdentity("a", "qemu", "100"),
    topologyIdentity("b", "qemu", "100"),
  );
  assert.equal(
    graph.filter((node) => node.type === "qemu").toJSON().edges.length,
    0,
  );
  assert.throws(
    () =>
      new InfrastructureTopology(
        [],
        [
          {
            from: "missing",
            to: "missing",
            type: "x",
            timestamp: 1,
            provenance: "observed",
          },
        ],
      ),
    { code: "validation" },
  );
});
