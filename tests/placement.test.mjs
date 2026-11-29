import { test } from "node:test";
import assert from "node:assert/strict";
import {
  evaluatePlacement,
  Placement,
  PlacementPolicyBuilder,
  PveCapacityProvider,
  defaultPlacementPolicy,
} from "../dist/index.js";

const now = 100000;
const GiB = 1024 ** 3;
/** Creates fully evidenced synthetic capacity, never a live infrastructure fixture. */
function node(name = "pve01", overrides = {}) {
  return {
    cluster: "fra1",
    node: name,
    timestamp: now,
    online: true,
    maintenance: false,
    logicalCpus: 16,
    physicalCores: 8,
    allocatedCpus: 4,
    cpuUsage: 0.2,
    memoryBytes: 64 * GiB,
    allocatedMemoryBytes: 16 * GiB,
    hostMemoryUsedBytes: 20 * GiB,
    guests: 2,
    networks: ["vmbr0"],
    templates: ["local:vztmpl/base.tar.zst"],
    cpuModels: ["verified-model"],
    labels: { tier: "enterprise" },
    hardware: ["gpu"],
    storage: [
      {
        id: "local",
        backend: "lvm",
        thin: false,
        shared: false,
        available: true,
        totalBytes: 1000 * GiB,
        availableBytes: 500 * GiB,
      },
    ],
    ...overrides,
  };
}
/** Minimal request using native memory helper semantics (MiB). */
function request(overrides = {}) {
  return { cores: 4, memory: 16 * 1024, storage: "100GiB", ...overrides };
}

test("placement separates hard constraints from deterministic ranking and qualified identity", () => {
  const snapshot = { nodes: [node("b"), node("a"), node("excluded")] };
  const result = evaluatePlacement(
    snapshot,
    request({
      excludedNodes: ["excluded"],
      includeRejected: true,
      score: () => 999999,
    }),
    defaultPlacementPolicy,
    now,
  );
  assert.deepEqual(
    result.map((item) => item.node),
    ["a", "b", "excluded"],
  );
  assert.equal(result[2].eligible, false);
  assert.ok(result[2].rejections.includes("node-excluded"));
  assert.equal(result[0].observed.physicalCores, 8);
  result[0].observed.storage[0].availableBytes = 0;
  assert.equal(snapshot.nodes[1].storage[0].availableBytes, 500 * GiB);
  assert.equal(
    evaluatePlacement(
      { nodes: [node("a", { online: false })] },
      request(),
      defaultPlacementPolicy,
      now,
    ).length,
    0,
  );
  assert.equal(
    evaluatePlacement(
      { nodes: [node("a"), node("a", { cluster: "ams1" })] },
      request(),
      defaultPlacementPolicy,
      now,
    ).length,
    2,
  );
});

test("placement policies account for allocations, overcommit, floors and caller reservations", () => {
  const snapshot = {
    nodes: [
      node("pve01", { allocatedCpus: 15, allocatedMemoryBytes: 60 * GiB }),
    ],
  };
  assert.equal(
    evaluatePlacement(snapshot, request(), defaultPlacementPolicy, now).length,
    0,
  );
  const policy = new PlacementPolicyBuilder()
    .cpuOvercommit(3)
    .memoryOvercommit(2)
    .reserveMemory(8 * 1024)
    .reserveStorage("50GiB")
    .build();
  const result = evaluatePlacement(snapshot, request(), policy, now)[0];
  assert.equal(result.effective.cpu, 33);
  assert.equal(result.effective.memoryBytes, 60 * GiB);
  assert.equal(result.effective.storageBytes, 450 * GiB);
  assert.equal(
    evaluatePlacement(
      snapshot,
      request({
        reservations: [{ cluster: "fra1", node: "pve01", cores: 40 }],
      }),
      policy,
      now,
    ).length,
    0,
  );
  const strict = new PlacementPolicyBuilder()
    .minimumRemaining(10, 40 * 1024, "450GiB")
    .build();
  assert.equal(
    evaluatePlacement({ nodes: [node()] }, request(), strict, now).length,
    0,
  );
  const blocked = new PlacementPolicyBuilder()
    .allowNodes(["pve02"])
    .excludeNodes(["pve01"])
    .build();
  assert.equal(
    evaluatePlacement(
      { nodes: [node()] },
      request({ allowedNodes: ["pve01"] }),
      blocked,
      now,
    ).length,
    0,
  );
});

test("placement rejects absent/stale/maintenance evidence and required capabilities", () => {
  for (const overrides of [
    { maintenance: undefined },
    { maintenance: true },
    { timestamp: 0 },
    { allocatedCpus: undefined },
    { hostMemoryUsedBytes: undefined },
    { online: undefined },
  ]) {
    const result = evaluatePlacement(
      { nodes: [node("pve01", overrides)] },
      request({ includeRejected: true }),
      defaultPlacementPolicy,
      now,
    );
    assert.equal(result[0].eligible, false);
    assert.ok(result[0].rejections.length > 0);
  }
  for (const requirements of [
    { network: "absent" },
    { template: "absent" },
    { cpuModel: "absent" },
    { hardware: ["absent"] },
    { labels: { tier: "absent" } },
    { storageBackend: "absent" },
    { storageId: "absent" },
  ]) {
    assert.equal(
      evaluatePlacement(
        { nodes: [node()] },
        request(requirements),
        defaultPlacementPolicy,
        now,
      ).length,
      0,
    );
  }
  assert.equal(
    evaluatePlacement(
      { nodes: [node()] },
      request({
        network: "vmbr0",
        template: "local:vztmpl/base.tar.zst",
        hardware: ["gpu"],
        cpuModel: "verified-model",
        labels: { tier: "enterprise" },
      }),
      defaultPlacementPolicy,
      now,
    ).length,
    1,
  );
});

test("shared capacity reservations apply across nodes and thin provisioning is explicit", () => {
  const shared = [
    {
      id: "shared",
      backend: "rbd",
      thin: true,
      shared: true,
      available: true,
      totalBytes: 1000 * GiB,
      availableBytes: 150 * GiB,
    },
  ];
  const snapshot = {
    nodes: [node("a", { storage: shared }), node("b", { storage: shared })],
  };
  assert.equal(
    evaluatePlacement(snapshot, request(), defaultPlacementPolicy, now).length,
    0,
  );
  const policy = new PlacementPolicyBuilder().allowThin().build();
  assert.equal(evaluatePlacement(snapshot, request(), policy, now).length, 2);
  const reservations = [
    {
      cluster: "fra1",
      node: "a",
      storageId: "shared",
      storageBytes: 100 * GiB,
    },
  ];
  assert.equal(
    evaluatePlacement(snapshot, request({ reservations }), policy, now).length,
    0,
  );
});

test("strategies and weights are deterministic and custom scorers cannot mutate source observations", () => {
  const snapshot = {
    nodes: [
      node("a", { guests: 5, cpuUsage: 0.8 }),
      node("b", { guests: 1, cpuUsage: 0.1 }),
    ],
  };
  assert.equal(
    evaluatePlacement(snapshot, request(), defaultPlacementPolicy, now)[0].node,
    "b",
  );
  assert.equal(
    evaluatePlacement(
      snapshot,
      request({ strategy: "bin-packing" }),
      defaultPlacementPolicy,
      now,
    )[0].node,
    "a",
  );
  assert.equal(
    evaluatePlacement(
      snapshot,
      request({ strategy: "spread" }),
      defaultPlacementPolicy,
      now,
    )[0].node,
    "b",
  );
  assert.equal(
    evaluatePlacement(
      snapshot,
      request({
        strategy: "weighted",
        weights: { cpu: 0, memory: 0, storage: 0 },
      }),
      defaultPlacementPolicy,
      now,
    )[0].node,
    "a",
  );
  const result = evaluatePlacement(
    snapshot,
    request({
      /** Verifies scorer mutation cannot affect retained observations. */
      score(candidate) {
        candidate.observed.node = "mutated";
        return candidate.node === "a" ? 10 : 1;
      },
    }),
    defaultPlacementPolicy,
    now,
  );
  assert.equal(result[0].node, "a");
  assert.equal(result[0].observed.node, "a");
  assert.throws(
    () =>
      evaluatePlacement(
        snapshot,
        request({ memory: -1 }),
        defaultPlacementPolicy,
        now,
      ),
    { code: "validation" },
  );
});

test("Placement snapshots inputs before asynchronous provider work and does no implicit provisioning", async () => {
  const policy = new PlacementPolicyBuilder()
    .maxAge(Number.MAX_SAFE_INTEGER)
    .build();
  let release;
  let reads = 0;
  const placement = new Placement(
    {
      /** Delays observation collection to test request snapshot isolation. */
      async snapshot() {
        reads++;
        return new Promise((resolve) => {
          release = resolve;
        });
      },
    },
    policy,
  );
  assert.equal(reads, 0);
  const input = request();
  const result = placement.find(input);
  input.cores = 1000;
  release({ nodes: [node()] });
  assert.equal((await result)[0].requested.cpu, 4);
  assert.equal(reads, 1);
});
