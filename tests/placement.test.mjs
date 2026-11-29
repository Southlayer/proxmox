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
        contents: ["images", "rootdir"],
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
      contents: ["images", "rootdir"],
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

// The default provider bounds concurrent node reads and retains partial observations safely.
test("PVE capacity provider limits concurrency and retains failed-node evidence", async () => {
  let active = 0;
  let peak = 0;
  const names = Array.from({ length: 12 }, (_, index) => `pve${index}`);
  const provider = new PveCapacityProvider(
    {
      nodes: {
        /** Supplies a local visible node inventory. */ async list() {
          return names.map((node) => ({ node, status: "online" }));
        },
        /** Supplies independent local node readers without real HTTP. */ get(
          name,
        ) {
          return {
            /** Tracks active node status requests and models one partial failure. */ async status() {
              active++;
              peak = Math.max(peak, active);
              await new Promise((resolve) => setTimeout(resolve, 1));
              active--;
              if (name === "pve0") {
                throw new Error("local fixture failure");
              }
              return {
                cpuinfo: { cores: 8, cpus: 16, model: "fixture" },
                cpu: 0.2,
                memory: { total: 1000, used: 100 },
              };
            },
            storage: {
              /** Supplies native storage observations. */ async list() {
                return [];
              },
            },
            network: {
              /** Supplies native active bridge evidence. */ async list() {
                return [{ iface: "vmbr0", active: true }];
              },
            },
          };
        },
      },
      cluster: {
        /** No visible guest allocations in this local fixture. */ async guests() {
          return [];
        },
      },
      ha: {
        /** Supplies explicit maintenance evidence. */ async status() {
          return names.map((node) => ({
            node,
            type: "lrm",
            "maintenance-requested": 0,
          }));
        },
      },
    },
    "fra1",
  );
  const snapshot = await provider.snapshot();
  assert.ok(peak <= 4);
  assert.equal(snapshot.nodes.length, 12);
  const failed = snapshot.nodes.find((entry) => entry.node === "pve0");
  assert.equal(failed.logicalCpus, undefined);
  assert.ok(failed.warnings.includes("node-observation-partially-unavailable"));
});

test("malformed placement requirements fail before provider collection", async () => {
  let reads = 0;
  const placement = new Placement({
    /** Detects any accidental collection for invalid input. */ async snapshot() {
      reads++;
      return { nodes: [] };
    },
  });
  for (const invalid of [
    null,
    request({ region: "unsupported-until-fleet" }),
    request({ labels: { tier: 42 } }),
    request({ weights: { unknown: 1 } }),
    request({ reservations: "invalid" }),
  ]) {
    await assert.rejects(placement.find(invalid), { code: "validation" });
  }
  assert.equal(reads, 0);
});

// Capacity is irrelevant when the backend cannot hold the requested native workload.
test("placement rejects backup-only stores and distinguishes QEMU images from LXC rootdir", () => {
  const storage = node().storage[0];
  const backup = node("pve01", {
    storage: [{ ...storage, contents: ["backup"] }],
  });
  assert.equal(
    evaluatePlacement(
      { nodes: [backup] },
      request(),
      defaultPlacementPolicy,
      now,
    ).length,
    0,
  );
  const containers = node("pve01", {
    storage: [{ ...storage, contents: ["rootdir"] }],
  });
  assert.equal(
    evaluatePlacement(
      { nodes: [containers] },
      request(),
      defaultPlacementPolicy,
      now,
    ).length,
    0,
  );
  assert.equal(
    evaluatePlacement(
      { nodes: [containers] },
      request({ guestType: "lxc" }),
      defaultPlacementPolicy,
      now,
    ).length,
    1,
  );
});

test("default capacity collection inventories native volume sizes and requested template availability", async () => {
  const calls = [];
  const provider = new PveCapacityProvider(
    {
      nodes: {
        /** Supplies one visible native node. */ async list() {
          return [{ node: "pve01", status: "online" }];
        },
        /** Supplies local status/storage/network contract readers. */ get() {
          return {
            /** Native physical/logical topology and host memory. */ async status() {
              return {
                cpuinfo: { cores: 8, cpus: 16, model: "fixture" },
                cpu: 0.1,
                memory: { total: 1000, used: 100 },
              };
            },
            storage: {
              /** Native content capability and backend capacity. */ async list() {
                return [
                  {
                    id: "local",
                    type: "lvm",
                    active: true,
                    enabled: true,
                    totalBytes: 1000,
                    availableBytes: 900,
                    content: ["images", "rootdir", "vztmpl"],
                  },
                ];
              },
              /** Native exact logical-volume and template inventory. */ get() {
                return {
                  content: {
                    /** Return the requested native content family. */
                    async list(options) {
                      calls.push(options.content);
                      if (options.content === "vztmpl") {
                        return [{ volumeId: "local:vztmpl/base.tar.zst" }];
                      }
                      return [
                        {
                          volumeId: `local:${options.content}/fixture`,
                          sizeBytes: 10,
                        },
                      ];
                    },
                  },
                };
              },
            },
            network: {
              /** Native active network inventory. */ async list() {
                return [];
              },
            },
          };
        },
      },
      cluster: {
        /** Supplies an ACL-visible local template identity. */ async guests() {
          return [
            { type: "qemu", node: "pve01", vmid: 900000, raw: { template: 1 } },
          ];
        },
      },
      ha: {
        /** Supplies explicit maintenance evidence. */ async status() {
          return [{ type: "lrm", node: "pve01", "maintenance-requested": 0 }];
        },
      },
    },
    "fra1",
  );
  const before = Date.now();
  const snapshot = await provider.snapshot(
    {},
    { template: "local:vztmpl/base.tar.zst" },
  );
  assert.deepEqual(calls, ["images", "rootdir", "vztmpl"]);
  assert.equal(snapshot.nodes[0].storage[0].allocatedBytes, 20);
  assert.equal(snapshot.nodes[0].storage[0].thin, false);
  assert.ok(snapshot.nodes[0].templates.includes("qemu:900000"));
  assert.ok(snapshot.nodes[0].templates.includes("local:vztmpl/base.tar.zst"));
  assert.ok(snapshot.nodes[0].timestamp >= before);
});

test("greedy simulation accounts for earlier proposals and never mutates observations", async () => {
  const { simulatePlacement } =
    await import("../dist/resources/placement/index.js");
  const snapshot = {
    nodes: [
      {
        cluster: "c",
        node: "n",
        timestamp: Date.now(),
        online: true,
        maintenance: false,
        logicalCpus: 4,
        allocatedCpus: 0,
        cpuUsage: 0,
        memoryBytes: 8 * 1024 ** 3,
        allocatedMemoryBytes: 0,
        hostMemoryUsedBytes: 0,
        storage: [
          {
            id: "s",
            backend: "lvm",
            contents: ["images"],
            thin: false,
            available: true,
            totalBytes: 100 * 1024 ** 3,
            availableBytes: 100 * 1024 ** 3,
          },
        ],
      },
    ],
  };
  const original = structuredClone(snapshot);
  const results = simulatePlacement(snapshot, [
    { id: "a", cores: 4, memory: 1024, storage: "1GiB" },
    { id: "b", cores: 1, memory: 1024, storage: "1GiB" },
  ]);
  assert.equal(results[0].candidate.node, "n");
  assert.equal(results[1].candidate, undefined);
  assert.ok(results[1].candidates[0].rejections.includes("insufficient-cpu"));
  assert.deepEqual(snapshot, original);
  assert.throws(
    () =>
      simulatePlacement(snapshot, [
        { id: "a", cores: 1, memory: 1, storage: "1GiB" },
        { id: "a", cores: 1, memory: 1, storage: "1GiB" },
      ]),
    { code: "validation" },
  );
});

test("placement uses qualified resource affinity, hard application constraints and observed reservation deduplication", async () => {
  const { evaluatePlacement } =
    await import("../dist/resources/placement/index.js");
  const base = {
    cluster: "a",
    node: "n",
    timestamp: Date.now(),
    online: true,
    maintenance: false,
    logicalCpus: 8,
    allocatedCpus: 4,
    cpuUsage: 0.1,
    memoryBytes: 8 * 1024 ** 3,
    allocatedMemoryBytes: 1024 ** 3,
    hostMemoryUsedBytes: 1024 ** 3,
    guestIds: [100],
    storage: [
      {
        id: "s",
        backend: "lvm",
        contents: ["images"],
        thin: false,
        available: true,
        totalBytes: 100 * 1024 ** 3,
        availableBytes: 90 * 1024 ** 3,
      },
    ],
  };
  const snapshot = { nodes: [base, { ...base, cluster: "b", guestIds: [] }] };
  const request = {
    cores: 4,
    memory: 1024,
    storage: "1GiB",
    includeRejected: true,
    affinity: [{ cluster: "a", vmid: 100 }],
    reservations: [{ cluster: "a", node: "n", guestId: 100, cores: 4 }],
    preferences: { clusters: ["b"], weight: 1000 },
  };
  const result = evaluatePlacement(snapshot, request);
  assert.equal(result[0].cluster, "a");
  assert.equal(result[0].eligible, true);
  assert.equal(result[0].appliedReservations.length, 0);
  assert.ok(result[1].rejections.includes("resource-affinity"));
  assert.ok(
    evaluatePlacement(snapshot, {
      ...request,
      affinity: [{ cluster: "missing", vmid: 100 }],
    }).every((candidate) => candidate.rejections.includes("missing-evidence")),
  );
  assert.ok(
    evaluatePlacement(snapshot, { ...request, eligibility: () => false }).every(
      (candidate) => candidate.rejections.includes("application-constraint"),
    ),
  );
});

test("verified shared storage reservations cross cluster aliases without moving CPU or memory reservations", () => {
  const first = node("pve01", { cluster: "a" });
  const second = node("pve02", { cluster: "b" });
  for (const host of [first, second]) {
    host.storage[0] = {
      ...host.storage[0],
      id: `store-${host.cluster}`,
      shared: true,
      sharedIdentity: "verified-fsid/pool",
      availableBytes: 100 * GiB,
    };
  }
  const candidates = evaluatePlacement(
    { nodes: [first, second] },
    {
      cores: 1,
      memory: 1024,
      storage: "70GiB",
      includeRejected: true,
      reservations: [
        {
          cluster: "a",
          node: "pve01",
          cores: 1,
          memory: 1024,
          storageId: "store-a",
          sharedStorageIdentity: "verified-fsid/pool",
          storageBytes: 40 * GiB,
        },
      ],
    },
    defaultPlacementPolicy,
    now,
  );
  const remote = candidates.find((candidate) => candidate.cluster === "b");
  assert.ok(remote.rejections.includes("insufficient-storage"));
  assert.equal(remote.effective.cpu, 12);
  assert.equal(remote.appliedReservations.length, 1);
});

test("batch simulation carries caller-verified storage identity across clusters", async () => {
  const { simulatePlacement } =
    await import("../dist/resources/placement/index.js");
  const nodes = [
    node("pve01", { cluster: "a", timestamp: Date.now() }),
    node("pve02", { cluster: "b", timestamp: Date.now() }),
  ];
  for (const host of nodes) {
    host.storage[0] = {
      ...host.storage[0],
      id: `store-${host.cluster}`,
      shared: true,
      sharedIdentity: "verified-fsid/pool",
      availableBytes: 100 * GiB,
    };
  }
  const result = simulatePlacement({ nodes }, [
    {
      id: "first",
      cores: 1,
      memory: 1024,
      storage: "70GiB",
      allowedNodes: ["pve01"],
    },
    {
      id: "second",
      cores: 1,
      memory: 1024,
      storage: "70GiB",
      allowedNodes: ["pve02"],
    },
  ]);
  assert.equal(result[0].candidate.cluster, "a");
  assert.equal(
    result[0].reservations[0].sharedStorageIdentity,
    "verified-fsid/pool",
  );
  assert.equal(result[1].candidate, undefined);
  assert.ok(
    result[1].candidates.some(
      (candidate) =>
        candidate.cluster === "b" &&
        candidate.rejections.includes("insufficient-storage"),
    ),
  );
});
