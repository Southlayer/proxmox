import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ProxmoxClient,
  auth,
  VMConfigBuilder,
  serializePCI,
  serializeUSB,
} from "../dist/index.js";

// Pure compounds must not configure hardware or infer host prerequisites.
test("passthrough builders validate sources, slots and native false flags", () => {
  const config = new VMConfigBuilder()
    .pci(0, {
      mapping: "gpu",
      pcie: true,
      "x-vga": false,
      mdev: "vendor-profile",
    })
    .usb(0, { host: "1234:5678", usb3: false })
    .build();
  assert.equal(
    config.native.hostpci0,
    "mapping=gpu,pcie=1,x-vga=0,mdev=vendor-profile",
  );
  assert.equal(config.native.usb0, "host=1234:5678,usb3=0");
  assert.equal(
    serializePCI({ host: "0000:01:00.0;0000:01:00.1" }),
    "host=0000:01:00.0;0000:01:00.1",
  );
  assert.equal(serializeUSB({ host: "1-2.3" }), "host=1-2.3");
  for (const config of [
    {},
    { host: "01:00.0", mapping: "gpu" },
    { mapping: "gpu,pcie=1" },
    { host: "not-a-device" },
  ]) {
    assert.throws(() => serializePCI(config), { code: "validation" });
  }
  assert.throws(() => new VMConfigBuilder().usb(14, { host: "spice" }), {
    code: "validation",
  });
  assert.throws(() => new VMConfigBuilder().pci(16, { mapping: "gpu" }), {
    code: "validation",
  });
});

test("native hardware discovery/mappings and guest attachment reuse bounded authenticated paths", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Returns a vacant digest-protected config or native discovery/acknowledgement. */ async request(
        request,
      ) {
        calls.push(request);
        if (request.method === "GET" && request.path.at(-1) === "config") {
          return { digest: "a".repeat(40) };
        }
        return request.method === "GET" ? [] : null;
      },
    },
  });
  try {
    const node = client.nodes.get("pve01");
    assert.equal(calls.length, 0);
    await node.devices.pci({ verbose: false });
    assert.equal(calls.at(-1).parameters.verbose, false);
    await node.devices.usb();
    await node.devices.mediated("0000:01:00.0");
    assert.deepEqual(calls.at(-1).path.slice(-2), ["0000:01:00.0", "mdev"]);
    const map = ["node=pve01,path=0000:01:00.0,id=1234:5678"];
    await client.hardware.pci.create("gpu", { map, mdev: false });
    assert.deepEqual(calls.at(-1).parameters.map, map);
    assert.equal(calls.at(-1).parameters.mdev, false);
    assert.throws(
      () => client.hardware.usb.create("usb", { map, mdev: true }),
      { code: "validation" },
    );
    const vm = node.qemu.get(100);
    assert.equal(await vm.passthrough.attachPCI(0, { mapping: "gpu" }), null);
    assert.equal(calls.at(-1).parameters.digest, "a".repeat(40));
    assert.equal(calls.at(-1).parameters.hostpci0, "mapping=gpu");
    await vm.passthrough.removePCI(0);
    assert.equal(calls.at(-1).parameters.delete, "hostpci0");
    assert.equal(calls.at(-1).path.at(-1), "config");
  } finally {
    await client.close();
  }
});
