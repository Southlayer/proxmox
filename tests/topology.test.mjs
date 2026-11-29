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

test("detailed topology connects disks, local bridge instances and VNet definitions without fabricating missing backend health", async () => {
  const { discoverTopology } =
    await import("../dist/resources/topology/index.js");
  const resources = [
    { id: "node/pve01", type: "node", node: "pve01", raw: {} },
    { id: "qemu/100", type: "qemu", node: "pve01", vmid: 100, raw: {} },
  ];
  const client = {
    cluster: {
      /** Returns explicit native aggregate evidence. */ async resources() {
        return resources;
      },
    },
    nodes: {
      /** Returns node-scoped read fixtures only. */ get() {
        return {
          storage: {
            /** Observes shared storage independently of node-local lifetime. */ async list() {
              return [{ id: "shared", shared: true }];
            },
          },
          network: {
            /** Observes native host interfaces. */ async list() {
              return [
                { iface: "vnet01", raw: { bridge_ports: "eno1" } },
                { iface: "eno1", raw: {} },
              ];
            },
          },
          qemu: {
            /** Returns explicit guest config references. */ get() {
              return {
                config: {
                  /** Contains disk/bridge refs and a sensitive field that must never enter graph JSON. */ async desired() {
                    return {
                      raw: {
                        scsi0: "shared:vm-100-disk-0,size=8G",
                        net0: "virtio=00:11:22:33:44:55,bridge=vnet01",
                        cipassword: "private-password",
                      },
                    };
                  },
                },
              };
            },
          },
        };
      },
    },
    sdn: {
      zones: {
        /** Observes the existing zone. */ async list() {
          return [{ id: "zone01", raw: {} }];
        },
      },
      vnets: {
        /** Observes the existing VNet-zone relation. */ async list() {
          return [{ id: "vnet01", raw: { zone: "zone01" } }];
        },
        /** Returns explicit subnet observations. */ get() {
          return {
            subnets: {
              /** No fabricated subnet. */ async list() {
                return [];
              },
            },
          };
        },
      },
    },
    ha: {
      resources: {
        /** Simulates an unavailable optional detail family. */ async list() {
          throw new Error("private-error");
        },
      },
    },
  };
  const graph = await discoverTopology(client, "fra", {
    include: ["guests", "storage", "network", "sdn", "ha"],
  });
  assert.ok(
    graph
      .impact({ cluster: "fra", type: "storage", id: "storage/shared" })
      .some((node) => node.resource === "qemu/100"),
  );
  assert.ok(
    graph
      .impact({ cluster: "fra", type: "vnet", id: "vnet01" })
      .some((node) => node.resource === "qemu/100"),
  );
  assert.ok(
    graph
      .toJSON()
      .warnings.some((warning) => warning.startsWith("unavailable:ha:")),
  );
  assert.ok(!JSON.stringify(graph).includes("private-password"));
  assert.ok(!JSON.stringify(graph).includes("private-error"));
});

test("routing and storage topology uses native IDs and projects only dependency references", async () => {
  const { ProxmoxClient, auth } = await import("../dist/index.js");
  const { discoverTopology } =
    await import("../dist/resources/topology/index.js");
  const data = new Map([
    ["cluster/resources", [{ id: "node/pve01", type: "node", node: "pve01" }]],
    [
      "nodes/pve01/storage",
      [
        { storage: "rbd", type: "rbd", content: "images", shared: 1 },
        { storage: "indexed", type: "rbd", content: "images", shared: 1 },
      ],
    ],
    [
      "storage",
      [
        { storage: "rbd", type: "rbd" },
        {
          storage: "indexed",
          type: "rbd",
          pool: "indexed-pool",
          keyring: "private-storage-key",
        },
        { storage: "local", type: "dir" },
      ],
    ],
    [
      "storage/rbd",
      {
        storage: "rbd",
        type: "rbd",
        pool: "rbd-data",
        keyring: "private-storage-key",
      },
    ],
    [
      "cluster/sdn/zones",
      [{ zone: "zone01", type: "evpn", controller: "core" }],
    ],
    ["cluster/sdn/vnets", []],
    [
      "cluster/sdn/controllers",
      [
        {
          controller: "core",
          type: "evpn",
          fabric: "mesh-01",
          "route-map-in": "outbound",
        },
      ],
    ],
    [
      "cluster/sdn/fabrics/all",
      {
        fabrics: [
          {
            id: "mesh-01",
            route_filter: "public",
            zone: "zone01",
            redistribute: ["source=static,route-map=outbound"],
          },
        ],
        nodes: [
          { fabric_id: "mesh-01", node_id: "pve01", interfaces: ["name=eno1"] },
          { fabric_id: "mesh-01", node_id: "remote", role: "external" },
        ],
      },
    ],
    ["cluster/sdn/prefix-lists", [{ id: "public" }]],
    ["cluster/sdn/route-maps", [{ id: "outbound" }, { id: "secondary" }]],
    [
      "cluster/sdn/route-maps/entries",
      [
        {
          "route-map-id": "outbound",
          action: "permit",
          order: 10,
          call: "downstream",
          match: ["key=ip-address-prefix-list,value=public"],
        },
        { "route-map-id": "secondary", order: 0, action: "deny" },
      ],
    ],
  ]);
  const requests = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Enforces exact verified native read paths. */
      async request(request) {
        const key = request.path.join("/");
        requests.push(key);
        assert.ok(data.has(key), key);
        return data.get(key);
      },
    },
  });
  try {
    const graph = await discoverTopology(client, "fra", {
      include: ["storage", "sdn", "fabrics"],
      strict: true,
    });
    const json = graph.toJSON();
    assert.equal(
      requests.filter((key) => key === "cluster/sdn/route-maps/entries").length,
      1,
    );
    assert.ok(
      !json.warnings.some((warning) => warning.startsWith("unavailable:")),
    );
    for (const relation of [
      "native-rbd-pool-reference",
      "matches-prefix-list",
      "calls-route-map",
      "uses-controller",
      "uses-underlay-fabric",
      "route-map-in",
      "redistributes-with-route-map",
      "uses-interface",
    ]) {
      assert.ok(
        json.edges.some((edge) => edge.type === relation),
        relation,
      );
    }
    assert.ok(
      graph
        .impact({ cluster: "fra", type: "prefix-list", id: "public" })
        .some((node) => node.resource === "outbound"),
    );
    assert.ok(
      json.nodes.some((node) => node.resource === "indexed/indexed-pool"),
    );
    assert.ok(!JSON.stringify(json).includes("private-storage-key"));
    assert.ok(
      !json.nodes.some(
        (node) => node.type === "node" && node.resource === "node/remote",
      ),
    );
    assert.ok(
      json.nodes.some(
        (node) => node.resource === "rbd/rbd-data" && node.data.referenceOnly,
      ),
    );
  } finally {
    await client.close();
  }
});
