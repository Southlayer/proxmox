import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import {
  ProxmoxTaskFailureError,
  ProxmoxTaskUnknownError,
  ProxmoxTaskObserverOverflowError,
  ProxmoxConnectionError,
  ProxmoxApiError,
  parseTaskProgress,
} from "../dist/index.js";
import { taskFixture, fixtureUpid, nativeTaskStatus } from "./task-fixture.mjs";
import { ProxmoxClient, auth } from "../dist/index.js";

test("invalid or explicitly unknown parser evidence clears prior progress rather than presenting it as current", async () => {
  const { task, client, fixture } = taskFixture();
  let reads = 0;
  /** Provides reliable evidence, then malformed output, then no new evidence. */
  const parser = () => {
    reads++;
    if (reads === 1) {
      return { percent: 50, phase: "copy", source: "log" };
    }
    if (reads === 2) {
      return { percent: NaN, source: "log" };
    }
    return null;
  };
  const events = [];
  for await (const event of task.watch({
    parser,
    monitoring: "progress",
    interval: 1,
    timeout: 1000,
  })) {
    if (event.type === "progress") {
      events.push(event.data);
      if (events.length === 2) {
        fixture.status = nativeTaskStatus(fixtureUpid, "stopped", "OK");
      }
    }
  }
  assert.equal(events[0].percent, 50);
  assert.equal(events[1].percent, null);
  assert.equal(events[1].retained, false);
  await client.close();
});

test("status-only wait avoids logs; mixed observers share polling and log errors do not fail success", async () => {
  const { client, task, fixture } = taskFixture();
  fixture.status = nativeTaskStatus(fixtureUpid, "stopped", "OK");
  await task.wait();
  assert.equal(fixture.logReads, 0);
  fixture.onLogs = () => {
    throw new ProxmoxApiError(403);
  };
  const [result, events] = await Promise.all([
    task.wait(),
    collectEvents(task.watch()),
  ]);
  assert.equal(result.state, "succeeded");
  assert.ok(events.some((event) => event.type === "logs-unavailable"));
  assert.equal(events.at(-1).data.state, "succeeded");
  assert.equal(fixture.statusReads, 2);
  await client.close();
});

test("progress survives empty pages as retained evidence and clears on terminal failure", async () => {
  const { client, task, fixture } = taskFixture();
  fixture.lines = ["reliable"];
  /** Returns one reliable copy phase; empty pages deliberately provide no new evidence. */
  const parser = ({ logs }) =>
    logs.some((line) => line.t === "reliable")
      ? { percent: null, phase: "copy", phasePercent: 50, source: "log" }
      : null;
  const events = [];
  for await (const event of task.watch({
    parser,
    monitoring: "progress",
    interval: 1,
  })) {
    events.push(event);
    if (event.type === "progress" && event.data.retained) {
      fixture.status = nativeTaskStatus(
        fixtureUpid,
        "stopped",
        "fixture failure",
      );
    }
  }
  assert.ok(
    events.some(
      (event) =>
        event.type === "progress" &&
        event.data.retained &&
        event.data.phasePercent === 50,
    ),
  );
  assert.ok(!events.some((event) => event.type === "log"));
  assert.equal(
    events.filter((event) => event.type === "progress").at(-1).data
      .phasePercent,
    undefined,
  );
  await client.close();
});

test("monitoring capacity is configurable and malformed limits are rejected", async () => {
  const options = {
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
  };
  assert.throws(
    () =>
      new ProxmoxClient({ ...options, taskMonitoring: { maxActiveTasks: 0 } }),
    { code: "validation" },
  );
  const client = new ProxmoxClient({
    ...options,
    taskMonitoring: { maxActiveTasks: 1, maxObserversPerTask: 1 },
    transport: {
      /** Returns stable running status without live network traffic. */
      async request() {
        return nativeTaskStatus(fixtureUpid);
      },
    },
  });
  const first = client.tasks
    .fromUPID(fixtureUpid)
    .watch({ monitoring: "status" });
  await first.next();
  await assert.rejects(client.tasks.fromUPID(fixtureUpid).watch().next(), {
    code: "capacity",
  });
  await first.return();
  await client.close();
});

/** Consumes the event stream explicitly; no automatic monitor is created by fixtures. */
async function collectEvents(watch) {
  const events = [];
  for await (const event of watch) {
    events.push(event);
  }
  return events;
}

// Multiple handles and independent waiters must share actual polling requests.
test("task monitoring is lazy, shared and drains terminal logs exactly once", async () => {
  const { client, task, fixture, calls } = taskFixture();
  fixture.lines = Array.from({ length: 123 }, (_, index) => `line ${index}`);
  fixture.status = nativeTaskStatus(fixtureUpid, "stopped", "OK");
  const first = task.watch({ interval: 5 });
  const second = client.tasks.fromUPID(fixtureUpid).watch({ interval: 10 });
  assert.equal(calls.length, 0);
  const [a, b] = await Promise.all([
    collectEvents(first),
    collectEvents(second),
  ]);
  assert.equal(fixture.statusReads, 1);
  for (const events of [a, b]) {
    assert.equal(events.filter((event) => event.type === "log").length, 123);
    assert.equal(events.at(-1).type, "terminal");
    assert.ok(
      events
        .filter((event) => event.type === "progress")
        .every((event) => event.data.percent === null),
    );
  }
  await client.close();
});

// No native DELETE may be inferred from local timeout, abort or iterator return.
test("observer cancellation is independent and return releases a pending next immediately", async () => {
  const { client, task, fixture, calls } = taskFixture();
  const signal = new AbortController();
  const watch = task.watch({ signal: signal.signal, interval: 5 });
  const survivor = task.wait({ interval: 5, timeout: 1000 });
  await watch.next();
  signal.abort("sensitive-fixture");
  await assert.rejects(watch.next(), {
    code: "cancelled",
    outcomeUnknown: false,
  });
  fixture.status = nativeTaskStatus(fixtureUpid, "stopped", "OK");
  assert.equal((await survivor).state, "succeeded");
  const heldStatus = Promise.withResolvers();
  fixture.onStatus = () => heldStatus.promise;
  const returned = task.watch();
  const pending = returned.next();
  await returned.return();
  assert.equal((await pending).done, true);
  heldStatus.resolve(nativeTaskStatus(fixtureUpid));
  assert.ok(calls.every((call) => call.method === "GET"));
  await client.close();
});

// Terminal states, unknown outcomes and local deadlines are not interchangeable.
test("wait distinguishes remote failure, unknown exits, timeout and shutdown", async () => {
  const { client, task, fixture } = taskFixture();
  fixture.status = nativeTaskStatus(
    fixtureUpid,
    "stopped",
    "sensitive-fixture",
  );
  await assert.rejects(task.wait({ interval: 1 }), (error) => {
    assert.ok(error instanceof ProxmoxTaskFailureError);
    assert.ok(!JSON.stringify(error).includes("sensitive-fixture"));
    return true;
  });
  fixture.status = nativeTaskStatus(fixtureUpid, "stopped");
  await assert.rejects(task.wait(), ProxmoxTaskUnknownError);
  fixture.status = nativeTaskStatus(fixtureUpid);
  await assert.rejects(task.wait({ timeout: 0 }), { code: "timeout" });
  const waiting = task.wait({ timeoutMs: 1000 });
  await client.close();
  await assert.rejects(waiting, { code: "closed" });
});

// Parser failure must never break status/log monitoring or fabricate successful progress.
test("operation progress extensions preserve zero and degrade invalid evidence to unknown", async () => {
  const { client, task, fixture } = taskFixture();
  const reference = task.toJSON();
  const status = nativeTaskStatus(fixtureUpid);
  const parsed = await task.status();
  assert.equal((await task.progress()).percent, null);
  assert.equal(fixture.logReads, 0);
  assert.equal(
    parseTaskProgress({ reference, status: parsed, logs: [] }, () => ({
      percent: 0,
      source: "log",
    })).percent,
    0,
  );
  for (const parser of [
    () => {
      throw new Error("sensitive-fixture");
    },
    () => ({ percent: NaN, source: "log" }),
    () => ({ percent: 101, source: "log" }),
    () => ({ percent: 50, source: "invented" }),
  ]) {
    assert.equal(
      parseTaskProgress({ reference, status: parsed, logs: [] }, parser)
        .percent,
      null,
    );
  }
  fixture.status = {
    ...status,
    status: "stopped",
    exitstatus: "fixture failure",
  };
  assert.equal(
    (await task.progress({ parser: () => ({ percent: 100, source: "log" }) }))
      .percent,
    null,
  );
  await client.close();
});

// A stalled application callback is local work and must not defeat the observer deadline.
test("wait callbacks are explicit, serial, and cancellable without blocking shared polling", async () => {
  const { client, task, fixture } = taskFixture();
  fixture.lines = ["one"];
  const callbackStarted = Promise.withResolvers();
  const stuck = Promise.withResolvers();
  const waiting = task.wait({
    interval: 2,
    timeout: 30,
    /** Holds application work so the local monitoring deadline can be verified. */
    onLog() {
      callbackStarted.resolve();
      return stuck.promise;
    },
  });
  await callbackStarted.promise;
  await assert.rejects(waiting, { code: "timeout" });
  stuck.resolve();
  await client.close();
});

// Native totals and a first-line digest make observable truncation explicit.
test("incremental logs suppress duplicates and expose rotation/reset", async () => {
  const { client, task, fixture } = taskFixture();
  fixture.lines = ["old first", "old second"];
  fixture.onStatus = () => {
    if (fixture.statusReads >= 2) {
      fixture.lines = ["new first"];
      return nativeTaskStatus(fixtureUpid, "stopped", "OK");
    }
    return nativeTaskStatus(fixtureUpid);
  };
  const events = await collectEvents(task.watch({ interval: 1 }));
  assert.equal(events.filter((event) => event.type === "log").length, 3);
  assert.equal(events.filter((event) => event.type === "log-reset").length, 1);
  await client.close();
});

// A slow subscriber cannot block another waiter or cause silent event loss.
test("bounded subscriber overflow does not terminate other observers", async () => {
  const { client, task, fixture } = taskFixture();
  fixture.lines = Array.from({ length: 250 }, (_, index) => `line ${index}`);
  fixture.status = nativeTaskStatus(fixtureUpid, "stopped", "OK");
  const slow = task.watch();
  await slow.next();
  const fast = task.wait({ interval: 1, timeout: 1000 });
  await fast;
  await assert.rejects(slow.next(), ProxmoxTaskObserverOverflowError);
  await client.close();
});

// Transient read retries are bounded; operation submission is never repeated.
test("read retries back off and release timers after the last observer leaves", async () => {
  const { client, task, fixture, calls } = taskFixture();
  fixture.onStatus = () => {
    if (fixture.statusReads < 3) {
      throw new ProxmoxConnectionError();
    }
    return nativeTaskStatus(fixtureUpid, "stopped", "WARNINGS: 1");
  };
  assert.equal(
    (await task.wait({ interval: 1, timeout: 1000 })).warnings,
    true,
  );
  assert.equal(fixture.statusReads, 3);
  const count = calls.length;
  await delay(10);
  assert.equal(calls.length, count);
  await client.close();
});

// Invalid runtime settings fail before any timer or request is created.
test("monitoring validates runtime options and contradictory aliases", () => {
  const { task } = taskFixture();
  for (const options of [
    null,
    { interval: 0 },
    { timeout: -1 },
    { signal: {} },
    { interval: 1, intervalMs: 2 },
    { parser: 1 },
    { interval: null },
  ]) {
    assert.throws(() => task.watch(options), { code: "validation" });
  }
});

// A caller signal aborted before the first next() must not be mislabeled as a timeout.
test("pre-aborted observation performs no I/O and retains cancellation semantics", async () => {
  const { client, task, calls } = taskFixture();
  const watch = task.watch({ signal: AbortSignal.abort("sensitive-fixture") });
  await assert.rejects(watch.next(), {
    code: "cancelled",
    outcomeUnknown: false,
  });
  await assert.rejects(task.wait({ signal: AbortSignal.abort() }), {
    code: "cancelled",
  });
  assert.equal(calls.length, 0);
  await watch.return();
  await client.close();
});

// A timed-out subscriber does not abort a shared read needed by a surviving waiter.
test("shared monitoring deadlines are independent", async () => {
  const { client, task, fixture } = taskFixture();
  const status = Promise.withResolvers();
  let sharedSignal;
  fixture.onStatus = (options) => {
    sharedSignal = options.signal;
    return status.promise;
  };
  const expired = task.wait({ timeout: 10, interval: 1 });
  const surviving = client.tasks
    .fromUPID(fixtureUpid)
    .wait({ timeout: 1000, interval: 1 });
  await assert.rejects(expired, { code: "timeout" });
  assert.equal(sharedSignal.aborted, false);
  status.resolve(nativeTaskStatus(fixtureUpid, "stopped", "OK"));
  assert.equal((await surviving).state, "succeeded");
  await client.close();
});

// First-line/total checks must not cause duplicate application callbacks.
test("duplicate log pages are ignored without losing terminal status", async () => {
  const { client, task, fixture } = taskFixture();
  const logs = [];
  fixture.onLogs = () => ({ data: [{ n: 1, t: "one" }], total: 1 });
  fixture.onStatus = () =>
    nativeTaskStatus(
      fixtureUpid,
      fixture.statusReads > 1 ? "stopped" : "running",
      "OK",
    );
  await task.wait({ interval: 1, onLog: (line) => logs.push(line.t) });
  assert.deepEqual(logs, ["one"]);
  await client.close();
});

// A file may shrink after the first-line probe and before the actual page request.
test("terminal log drain recovers truncation racing with pagination", async () => {
  const { client, task, fixture } = taskFixture();
  fixture.lines = ["old first", "old second"];
  let rotated = false;
  fixture.onStatus = () => {
    if (fixture.statusReads === 1) {
      return nativeTaskStatus(fixtureUpid);
    }
    return nativeTaskStatus(fixtureUpid, "stopped", "OK");
  };
  fixture.onLogs = (options) => {
    const { start, limit } = options.parameters;
    if (start === 2 && !rotated) {
      rotated = true;
      fixture.lines = ["new first"];
      return { data: [], total: 1 };
    }
    return {
      data: fixture.lines
        .map((t, index) => ({ n: index + 1, t }))
        .slice(start, start + limit),
      total: fixture.lines.length,
    };
  };
  const events = await collectEvents(task.watch({ interval: 1 }));
  assert.deepEqual(
    events.filter((event) => event.type === "log").map((event) => event.data.t),
    ["old first", "old second", "new first"],
  );
  assert.equal(events.filter((event) => event.type === "log-reset").length, 1);
  assert.equal(events.at(-1).type, "terminal");
  await client.close();
});

// A newly requested faster observer must not wait for a much slower sleep to expire.
test("fast observers wake a slower shared polling cadence", async () => {
  const { client, task, fixture } = taskFixture();
  const slow = task.watch({ interval: 1000 });
  await slow.next();
  await delay(5);
  fixture.status = nativeTaskStatus(fixtureUpid, "stopped", "OK");
  await task.wait({ interval: 1, timeout: 200 });
  await slow.return();
  await client.close();
});

// Unreadable history is not success, and retry counts must stay finite.
test("missing history and exhausted transient reads surface failures", async () => {
  const { client, task, fixture } = taskFixture();
  fixture.onStatus = () => {
    throw new ProxmoxApiError(400);
  };
  await assert.rejects(task.wait({ interval: 1 }), {
    code: "api",
    status: 400,
  });
  assert.equal(fixture.statusReads, 1);
  fixture.statusReads = 0;
  fixture.onStatus = () => {
    throw new ProxmoxConnectionError();
  };
  await assert.rejects(task.wait({ interval: 1, timeout: 1000 }), {
    code: "connection",
  });
  assert.equal(fixture.statusReads, 4);
  await client.close();
});

// Registry capacity bounds state even when applications create many handles.
test("monitor registry bounds active tasks and observers", async () => {
  const { client, task } = taskFixture();
  const observers = Array.from({ length: 64 }, () => task.watch());
  const reads = observers.map((observer) => observer.next());
  const excess = task.watch();
  await assert.rejects(excess.next(), { code: "capacity" });
  await Promise.all(observers.map((observer) => observer.return()));
  await Promise.all(reads);
  const tasks = Array.from({ length: 32 }, (_, index) =>
    client.tasks.fromUPID(fixtureUpid.replace(":100:", `:${index}:`)).watch(),
  );
  const taskReads = tasks.map((observer) => observer.next());
  await assert.rejects(
    client.tasks
      .fromUPID(fixtureUpid.replace(":100:", ":extra:"))
      .watch()
      .next(),
    { code: "capacity" },
  );
  await Promise.all(tasks.map((observer) => observer.return()));
  await Promise.all(taskReads);
  await client.close();
});
