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
