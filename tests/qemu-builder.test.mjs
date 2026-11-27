import test from "node:test";
import assert from "node:assert/strict";
import {
  VMConfigBuilder,
  cpu,
  memory,
  disk,
  nic,
  storageBytes,
} from "../dist/resources/qemu/index.js";

test("VM builder emits verified native compound syntax and preserves false/zero", () => {
  const config = new VMConfigBuilder()
    .name("web-01")
    .description("fixture")
    .cpu(cpu.host(4, 2))
    .memory(memory.gib(8))
    .balloon(0)
    .numa(false)
    .bios("ovmf")
    .machine("q35")
    .bootOrder("scsi0", "net0")
    .disk(
      disk.scsi(0, {
        storage: "local-lvm",
        size: "40G",
        discard: true,
        backup: false,
      }),
    )
    .interface(
      nic.virtio(0, {
        bridge: "vmbr0",
        mac: "02:00:00:aa:bb:cc",
        tag: 100,
        firewall: false,
        rate: 0,
        mtu: 1500,
        queues: 0,
        linkDown: false,
      }),
    )
    .guestAgent({ enabled: true, "freeze-fs": false })
    .tags("prod", "web", "prod")
    .startup({ order: 1, up: 0, down: 60 })
    .onBoot(false)
    .scsiController("virtio-scsi-single")
    .native({ ostype: "l26" })
    .build();
  assert.equal(config.memory, 8192);
  assert.equal(config.balloon, 0);
  assert.equal(config.numa, false);
  assert.equal(config.scsi0, "local-lvm:40,discard=on,backup=0");
  assert.equal(
    config.net0,
    "virtio=02:00:00:AA:BB:CC,bridge=vmbr0,tag=100,firewall=0,mtu=1500,queues=0,rate=0,link_down=0",
  );
  assert.equal(config.boot, "order=scsi0;net0");
  assert.equal(config.agent, "enabled=1,freeze-fs=0");
  assert.equal(config.tags, "prod;web");
  assert.equal(config.startup, "order=1,up=0,down=60");
});
test("VM presets and snapshots are defensive, failed mutations leave state unchanged", () => {
  const preset = { memory: 2048, native: { ostype: "l26" } };
  const builder = VMConfigBuilder.from(preset);
  preset.native.ostype = "other";
  const first = builder.build();
  builder.name("web-02");
  first.native.ostype = "mutated";
  first.memory = 16;
  assert.deepEqual(builder.build(), {
    memory: 2048,
    name: "web-02",
    native: { ostype: "l26" },
  });
  assert.throws(() => builder.memory(15));
  assert.equal(builder.build().memory, 2048);
  assert.throws(() => builder.native({ ostype: "duplicate" }));
});
test("units distinguish binary/decimal sizes and reject overflow or silent rounding", () => {
  assert.equal(storageBytes("1G"), 1024 ** 3);
  assert.equal(storageBytes("1GiB"), 1024 ** 3);
  assert.equal(storageBytes("1GB"), 1000 ** 3);
  assert.equal(memory.gib(0.5), 512);
  for (const size of [
    "-1G",
    "+1G",
    "1",
    "1gb",
    "0G",
    "0.1B",
    "999999999999T",
    undefined,
  ]) {
    assert.throws(() => storageBytes(size));
  }
  assert.throws(() => memory.size("1GB"));
  assert.throws(() => memory.gib(0.0001));
  assert.throws(() => memory.gib("2"), { code: "validation" });
  assert.throws(() => storageBytes("9007199254740991.1B"), {
    code: "validation",
  });
});
test("device validation rejects delimiters, invalid slots/models and native collisions", () => {
  for (const config of [
    { storage: "local,bad", size: "1G" },
    { storage: "local", size: "1G", volume: "local:existing" },
    { volume: "local:a,backup=0" },
    { volume: "local:disk", backup: "false" },
  ]) {
    assert.throws(() => disk.scsi(0, config));
  }
  assert.throws(() => disk.scsi(31, { storage: "local", size: "1G" }));
  assert.throws(() => disk.ide(0, { volume: "local:disk", iothread: true }));
  assert.throws(() => nic.virtio(32));
  for (const config of [
    { bridge: "vmbr0,firewall=0" },
    { mac: "invalid" },
    { tag: 4095 },
    { mtu: 65521 },
    { queues: 65 },
    { rate: -1 },
    { unknown: true },
  ]) {
    assert.throws(() => nic.virtio(0, config));
  }
  assert.throws(() => nic.e1000(0, { mtu: 1500 }));
  assert.throws(() => new VMConfigBuilder().native({ cores: 2 }));
  assert.throws(() => new VMConfigBuilder().cpu({ cores: 0 }));
  assert.throws(() => new VMConfigBuilder().guestAgent({ enabled: "true" }));
  assert.throws(() => new VMConfigBuilder().bootOrder("scsi0", "scsi0"));
  assert.throws(() => new VMConfigBuilder().native(null), {
    code: "validation",
  });
  assert.throws(
    () =>
      new VMConfigBuilder().cpu({
        cores: 1,
        signal: new AbortController().signal,
      }),
    { code: "validation" },
  );
  assert.throws(() => disk.scsi("0", { volume: "local:disk" }), {
    code: "validation",
  });
  assert.throws(() => nic.virtio("0"), { code: "validation" });
});

test("builders reject invalid JS slots and normalize explicitly undefined optional values", () => {
  for (const input of [null, undefined, 1, {}, []]) {
    assert.throws(() => new VMConfigBuilder().bootOrder(input), {
      code: "validation",
    });
    assert.throws(
      () =>
        new VMConfigBuilder().disk({
          id: input,
          config: { volume: "local:disk" },
        }),
      { code: "validation" },
    );
  }
  assert.throws(
    () =>
      new VMConfigBuilder().interface({
        index: "0",
        config: { model: "virtio" },
      }),
    { code: "validation" },
  );
  assert.deepEqual(
    new VMConfigBuilder()
      .cpu({ cores: 2, sockets: undefined, type: undefined })
      .build(),
    { cores: 2, sockets: 1 },
  );
  assert.equal(
    disk.scsi(0, { volume: "local:disk", backup: undefined }).config.volume,
    "local:disk",
  );
  assert.throws(() => new VMConfigBuilder().cpu({ cores: undefined }), {
    code: "validation",
  });
});
