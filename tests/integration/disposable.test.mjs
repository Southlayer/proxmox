import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync, appendFileSync } from "node:fs";
import {
  ProxmoxClient,
  auth,
  LXCConfigBuilder,
  VMConfigBuilder,
  CloudInitBuilder,
} from "../../dist/index.js";
import { disposableConfig, readLabFile } from "./lab-config.mjs";

const config = disposableConfig(process.env);
// No infrastructure or credential/file access occurs without the explicit disposable profile.
test(
  "authorized disposable virtualization lifecycle",
  { skip: !config, timeout: 1800000 },
  async (context) => {
    const { credentials, fixture, journal } = config;
    const client = new ProxmoxClient({
      endpoint: credentials.endpoint,
      auth: auth.token({ id: credentials.id, secret: credentials.secret }),
    });
    const created = [];
    let journalOpened = false;
    /** Writes only non-secret operation identity before each potentially ambiguous submission. */
    function record(operation, id) {
      appendFileSync(
        journal,
        JSON.stringify({
          timestamp: Date.now(),
          operation,
          node: credentials.node,
          id,
        }) + "\n",
        { mode: 0o600 },
      );
    }
    /** Waits explicitly for native tasks; synchronous/null writes remain distinct. */
    async function wait(task) {
      if (task) {
        await task.wait({ timeoutMs: 600000 });
      }
    }
    try {
      writeFileSync(
        journal,
        JSON.stringify({
          pool: fixture.pool,
          node: credentials.node,
          targets: fixture.vmids,
          cleanup: "manual-explicit-only",
        }) + "\n",
        { flag: "wx", mode: 0o600 },
      );
      journalOpened = true;
      const pool = await client.raw.get(["pools", fixture.pool]);
      assert.ok(pool && typeof pool === "object");
      assert.ok(
        Array.isArray(pool.members) && pool.members.length === 0,
        "Dedicated test pool must start empty.",
      );
      const visible = await client.cluster.guests();
      assert.ok(
        fixture.vmids.every(
          (id) => !visible.some((guest) => guest.vmid === id),
        ),
        "Target IDs must be vacant; server allocation remains authoritative.",
      );
      const node = client.nodes.get(credentials.node);
      const [vmid, ctid, cloneid, restoreid] = fixture.vmids;
      const vm = node.qemu.get(vmid);
      const container = node.lxc.get(ctid);
      await context.test(
        "QEMU template clone and CPU/memory/disk configuration",
        async () => {
          record("qemu-clone-submission", vmid);
          await wait(
            await node.qemu.get(fixture.qemuTemplate).clone({
              newid: vmid,
              name: `pvekit-test-${vmid}`,
              pool: fixture.pool,
              full: true,
              storage: fixture.storage,
            }),
          );
          created.push(vmid);
          record("qemu-configure", vmid);
          await wait(
            await vm.configure(
              new VMConfigBuilder().memory(1024).cpu({ cores: 2 }).build(),
            ),
          );
          record("qemu-grow-disk", vmid);
          await wait(
            await vm.disks
              .get(fixture.qemuDisk ?? "scsi0")
              .resize({ size: "1GiB", mode: "grow" }),
          );
        },
      );
      assert.ok(
        created.includes(vmid),
        "Provisioning failed; dependent tests must not address another guest.",
      );
      await context.test(
        "LXC provisioning, clone, config and snapshots",
        async () => {
          record("lxc-create-submission", ctid);
          await wait(
            await node.lxc.create(
              ctid,
              new LXCConfigBuilder()
                .hostname(`pvekit-test-${ctid}`)
                .memory(512)
                .cores(1)
                .unprivileged(true)
                .rootfs({ storage: fixture.storage, size: "8GiB" })
                .build(),
              {
                ostemplate: fixture.lxcTemplate,
                pool: fixture.pool,
                storage: fixture.storage,
              },
            ),
          );
          created.push(ctid);
          await container.configure({ memory: 1024, swap: 0 });
          await wait(await container.snapshots.create("pvekit-test"));
          await wait(
            await container.snapshots.rollback("pvekit-test", { start: false }),
          );
          record("lxc-clone-submission", cloneid);
          await wait(
            await container.clone(cloneid, {
              full: true,
              pool: fixture.pool,
              storage: fixture.storage,
            }),
          );
          created.push(cloneid);
        },
      );
      await context.test(
        "Cloud-Init native generation",
        { skip: !fixture.features.includes("cloud-init") },
        async () => {
          record("cloud-init-configure", vmid);
          await wait(
            await vm.cloudInit.configure(
              new CloudInitBuilder()
                .username("pvekit")
                .network(0, { ipv4: { mode: "dhcp" }, ipv6: { mode: "auto" } })
                .build(),
            ),
          );
          await vm.cloudInit.regenerate();
          assert.equal(typeof (await vm.cloudInit.dump("user")), "string");
        },
      );
      await context.test(
        "Isolated network and firewall configuration",
        {
          skip:
            !fixture.features.includes("network") &&
            !fixture.features.includes("firewall"),
        },
        async () => {
          if (fixture.features.includes("network")) {
            assert.ok(
              created.includes(ctid),
              "Container provisioning must succeed before network configuration.",
            );
            record("guest-network-configure", vmid);
            await wait(
              await vm.interfaces.get(0).update({
                model: "virtio",
                bridge: fixture.bridge,
                firewall: true,
              }),
            );
            await container.configure(
              new LXCConfigBuilder()
                .interface(0, {
                  name: "eth0",
                  bridge: fixture.bridge,
                  ipv4: "dhcp",
                  ipv6: "auto",
                  firewall: true,
                })
                .build(),
            );
          }
          if (fixture.features.includes("firewall")) {
            record("guest-firewall-rule", vmid);
            await vm.firewall.rules.create({
              direction: "in",
              action: "ACCEPT",
              protocol: "icmp",
              enabled: false,
              comment: "Disposable PVEKit test",
            });
            await vm.firewall.rules.list();
          }
        },
      );
      await context.test(
        "Isolated SDN definition/apply",
        { skip: !fixture.features.includes("sdn") },
        async () => {
          const suffix = String(vmid % 100000).padStart(5, "0");
          const zone = `pzt${suffix}`;
          const vnet = `pvt${suffix}`;
          record("sdn-create", zone);
          await client.sdn.zones.create({
            id: zone,
            type: "simple",
            nodes: [credentials.node],
          });
          await client.sdn.vnets.create({
            id: vnet,
            zone,
            alias: "Disposable PVEKit test",
          });
          if (fixture.features.includes("sdn-apply")) {
            record("sdn-cluster-apply", zone);
            await wait(await client.sdn.apply());
          }
        },
      );
      await context.test(
        "Isolated Ceph pool creation",
        { skip: !fixture.features.includes("ceph") },
        async () => {
          const name = `pvekit-test-${vmid}`;
          record("ceph-pool-create", name);
          await wait(
            await node.ceph.pools.create({
              name,
              size: 3,
              minSize: 2,
              pgNum: 8,
              pgAutoscaleMode: "off",
            }),
          );
          await node.ceph.pools.get(name).status();
        },
      );
      await context.test(
        "Isolated management certificate replacement",
        { skip: !fixture.features.includes("certificates") },
        async () => {
          const certificates = readLabFile(
            fixture.certificateChain,
            1048576,
          ).toString("utf8");
          const key = readLabFile(fixture.certificateKey, 1048576).toString(
            "utf8",
          );
          record("certificate-replacement", credentials.node);
          await node.certificates.install({
            certificates,
            key,
            force: true,
            restart: fixture.restartProxy === true,
          });
          await node.certificates.list();
        },
      );
      record("qemu-start", vmid);
      await wait(await vm.start());
      await context.test(
        "Current/history/sampling and read-only placement",
        async () => {
          await vm.metrics.current();
          await vm.metrics.history({ timeframe: "hour" });
          const watcher = vm.metrics.watch({ interval: 50 });
          try {
            await watcher.next();
            await watcher.next();
          } finally {
            await watcher.return();
          }
          assert.ok(
            Array.isArray(
              await client.placement.find({
                cores: 1,
                memory: 512,
                storage: "1GiB",
                includeRejected: true,
              }),
            ),
          );
        },
      );
      await context.test(
        "Guest Agent readiness and native information",
        { skip: !fixture.features.includes("guest-agent") },
        async () => {
          await vm.agent.waitUntilReady({ timeoutMs: 120000 });
          await vm.agent.osInfo();
          await vm.agent.networkInterfaces();
        },
      );
      await context.test(
        "Native console ticket lifecycle",
        { skip: !fixture.features.includes("console") },
        async () => {
          record("console-worker", vmid);
          const session = await vm.console.vnc();
          try {
            assert.ok(session.websocket().parameters.vncticket);
          } finally {
            session.close();
          }
        },
      );
      await context.test(
        "Backup discovery and explicit restore",
        { skip: !fixture.features.includes("backup-restore") },
        async () => {
          const existingArchives = new Set(
            (
              await node.storage
                .get(fixture.backupStorage)
                .content.list({ content: "backup", vmid })
            ).map((entry) => entry.volumeId),
          );
          record("backup-submission", vmid);
          const backup = await vm.backup.create({
            storage: fixture.backupStorage,
            mode: "snapshot",
            pruneAfterBackup: false,
          });
          assert.ok(
            backup,
            "Native no-task response is not a completed backup.",
          );
          await wait(backup);
          const archives = await node.storage
            .get(fixture.backupStorage)
            .content.list({ content: "backup", vmid });
          const newArchives = archives.filter(
            (entry) => !existingArchives.has(entry.volumeId),
          );
          assert.equal(
            newArchives.length,
            1,
            "Restore must select the unique newly created archive.",
          );
          record("restore-submission", restoreid);
          await wait(
            await node.qemu.restore({
              vmid: restoreid,
              archive: newArchives[0].volumeId,
              storage: fixture.storage,
              pool: fixture.pool,
              overwrite: false,
              unique: true,
            }),
          );
          created.push(restoreid);
        },
      );
      await context.test(
        "Isolated access/ACL and token lifecycle",
        { skip: !fixture.features.includes("access") },
        async () => {
          const userid = `pvekit-test-${vmid}@pve`;
          const group = `pvekit-test-${vmid}`;
          const role = `LabObserver_${vmid}`;
          record("access-test-identities", vmid);
          await client.access.groups.create(group, {
            comment: "Disposable PVEKit lab",
          });
          await client.access.users.create(userid, {
            groups: group,
            enable: true,
          });
          await client.access.roles.create(role, { privs: "VM.Audit" });
          await client.access.acl.configure({
            path: `/vms/${vmid}`,
            users: userid,
            roles: role,
            propagate: false,
          });
          const tokens = client.access.users.tokens(userid);
          const createdToken = await tokens.create("lab", { privsep: true });
          const tokenClient = new ProxmoxClient({
            endpoint: credentials.endpoint,
            auth: auth.token({
              id: createdToken.id,
              secret: createdToken.secret(),
            }),
          });
          try {
            await client.access.acl.configure({
              path: `/vms/${vmid}`,
              tokens: createdToken.id,
              roles: role,
              propagate: false,
            });
            await tokenClient.nodes
              .get(credentials.node)
              .qemu.get(vmid)
              .status();
            await tokens.configure("lab", {
              comment: "Verified disposable token",
            });
            await client.access.permissions({
              userid: createdToken.id,
              path: `/vms/${vmid}`,
            });
            await tokens.delete("lab");
            await assert.rejects(
              tokenClient.nodes.get(credentials.node).qemu.get(vmid).status(),
            );
          } finally {
            createdToken.close();
            await tokenClient.close();
          }
        },
      );
      await context.test(
        "Native HA registration acknowledgement",
        { skip: !fixture.features.includes("ha") },
        async () => {
          record("ha-register", vmid);
          await client.ha.resources.create(`vm:${vmid}`, { state: "ignored" });
          await client.ha.resources.get(`vm:${vmid}`).info();
          await client.ha.status();
        },
      );
      await context.test(
        "Native replication schedule and status",
        { skip: !fixture.features.includes("replication") },
        async () => {
          record("replication-create", vmid);
          await client.replication.create(
            `${vmid}-0`,
            fixture.replicationTarget,
            { disable: true },
          );
          const job = client.replication.get(`${vmid}-0`);
          await job.enable();
          await job.scheduleNow(credentials.node);
          await job.status(credentials.node);
        },
      );
    } finally {
      // No implicit destructive rollback: journal and resources remain for explicit reconciliation/cleanup.
      if (journalOpened) {
        record("completed-or-failed-review-required", created.join(","));
      }
      await client.close();
    }
  },
);
