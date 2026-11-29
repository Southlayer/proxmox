import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, ProxmoxFleet, auth } from "../../dist/index.js";
import { integrationConfig } from "./config.mjs";

const config = integrationConfig(process.env);
const features = new Set(
  (process.env.PVEKIT_READ_FEATURES ?? "").split(",").filter(Boolean),
);
if (
  config &&
  [...features].some(
    (feature) =>
      ![
        "logs",
        "access",
        "hardware",
        "certificates",
        "sdn",
        "firewall",
        "ha",
        "replication",
        "ceph",
        "catalogs",
        "routing",
        "notifications",
        "metric-servers",
        "detailed-topology",
        "events",
      ].includes(feature),
  )
) {
  throw new Error("Unknown read-only integration feature.");
}
// Each optional family is a real read scenario requiring explicit feature selection and native privileges.
test(
  "authorized lab infrastructure observations",
  { skip: !config },
  async (context) => {
    const client = new ProxmoxClient({
      endpoint: config.endpoint,
      auth: auth.token({ id: config.id, secret: config.secret }),
    });
    const node = client.nodes.get(config.node);
    try {
      await context.test(
        "read-only SDK fleet capacity and topology",
        async () => {
          const fleet = new ProxmoxFleet(1);
          fleet.register("lab", client);
          try {
            await fleet.status();
            await fleet.capacity();
            await fleet.topology.get();
          } finally {
            await fleet.close();
          }
        },
      );
      await context.test(
        "node administration and storage observations",
        async () => {
          await node.system.dns();
          await node.system.time();
          await node.system.services.list();
          await node.system.updates();
          await node.system.repositories();
          await node.system.subscription();
          await node.system.capabilities();
          await node.storage.list();
          await node.metrics.current();
        },
      );
      await context.test(
        "native system logs and gzip journal",
        { skip: !features.has("logs") },
        async () => {
          await node.system.logs({ limit: 10 });
          await node.system.journal({ lastentries: 10 });
        },
      );
      await context.test(
        "access accounts, groups, roles, realms, privileges and caller permissions",
        { skip: !features.has("access") },
        async () => {
          await client.access.users.list();
          await client.access.groups.list();
          await client.access.roles.list();
          await client.access.privileges();
          await client.access.acl.list();
          await client.access.realms();
          await client.access.permissions();
        },
      );
      await context.test(
        "native PCI USB mediated and resource mapping observations",
        { skip: !features.has("hardware") },
        async () => {
          await node.devices.pci();
          await node.devices.usb();
          await client.hardware.pci.list();
          await client.hardware.usb.list();
        },
      );
      await context.test(
        "certificate and ACME metadata without replacement",
        { skip: !features.has("certificates") },
        async () => {
          await node.certificates.list();
          await client.acmeAccounts.list();
        },
      );
      await context.test(
        "SDN and host network observations",
        { skip: !features.has("sdn") },
        async () => {
          await client.sdn.zones.list();
          await client.sdn.vnets.list();
          await node.network.list();
        },
      );
      await context.test(
        "native firewall observations",
        { skip: !features.has("firewall") },
        async () => {
          await client.firewall.rules.list();
          await client.firewall.options.get();
        },
      );
      await context.test(
        "native HA status and resource policy",
        { skip: !features.has("ha") },
        async () => {
          await client.ha.status();
          await client.ha.resources.list();
        },
      );
      await context.test(
        "native replication configuration",
        { skip: !features.has("replication") },
        async () => {
          await client.replication.list();
        },
      );
      await context.test(
        "native Ceph distributed observations",
        { skip: !features.has("ceph") },
        async () => {
          await node.ceph.status();
          await node.ceph.pools.list();
        },
      );
      await context.test(
        "native image and template catalogs",
        { skip: !features.has("catalogs") },
        async () => {
          await client.templates.list();
          await client.images.list({ node: config.node });
        },
      );
      await context.test(
        "native routing policy views",
        { skip: !features.has("routing") },
        async () => {
          const prefixes = await client.sdn.prefixLists.list();
          for (const prefix of prefixes.slice(0, 10)) {
            await client.sdn.prefixLists.info(prefix.id);
            await client.sdn.prefixLists.prefixEntries(prefix.id).list();
          }
          const maps = await client.sdn.routeMaps.list();
          for (const map of maps.slice(0, 10)) {
            await client.sdn.routeMaps.info(map.id);
          }
        },
      );
      await context.test(
        "native notification inventories without delivery",
        { skip: !features.has("notifications") },
        async () => {
          await client.notifications.targets();
          await client.notifications.matchers.list();
        },
      );
      await context.test(
        "native external metric destinations without connection test",
        { skip: !features.has("metric-servers") },
        async () => {
          await client.metricServers.list();
        },
      );
      await context.test(
        "qualified Fleet discovery and detailed topology",
        { skip: !features.has("detailed-topology") },
        async () => {
          const fleet = new ProxmoxFleet(1);
          fleet.register("lab", client, {
            region: "test-region",
            placement: { excludeNodes: ["excluded-fixture-node"] },
          });
          try {
            await fleet.inventory.pools({ region: "test-region" });
            await fleet.inventory.templates({ region: "test-region" });
            await fleet.inventory.networks({ region: "test-region" });
            await fleet.metrics.current({ region: "test-region" });
            const graph = await fleet.topology.get({
              region: "test-region",
              include: ["all"],
            });
            assert.ok(
              graph.toJSON().nodes.every((item) => item.cluster === "lab"),
            );
          } finally {
            await fleet.close();
          }
        },
      );
      await context.test(
        "explicit event subscription cleans up on timeout or observed transition",
        { skip: !features.has("events") },
        async () => {
          const controller = new AbortController();
          const deadline = setTimeout(() => controller.abort(), 15000);
          try {
            for await (const event of client.events.watch({
              interval: 2000,
              signal: controller.signal,
            })) {
              assert.equal(event.provenance, "inferred");
              break;
            }
          } catch (error) {
            if (!controller.signal.aborted || error?.code !== "cancelled") {
              throw error;
            }
          } finally {
            clearTimeout(deadline);
            controller.abort();
          }
        },
      );
      await context.test("capacity planning remains read-only", async () => {
        const candidates = await client.placement.find({
          cores: 1,
          memory: 512,
          storage: "1GiB",
          includeRejected: true,
        });
        assert.ok(Array.isArray(candidates));
      });
    } finally {
      await client.close();
    }
  },
);
