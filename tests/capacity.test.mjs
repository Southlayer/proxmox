import test from "node:test";
import assert from "node:assert/strict";
import { summarizeCapacity } from "../dist/resources/capacity/index.js";
test("capacity weights CPUs and deduplicates shared storage with qualified identity", () => {
  const nodes = [
    {
      cluster: "a",
      node: "n1",
      timestamp: 100,
      logicalCpus: 2,
      cpuUsage: 1,
      storage: [
        { id: "shared", shared: true, totalBytes: 100, availableBytes: 80 },
      ],
    },
    {
      cluster: "a",
      node: "n2",
      timestamp: 200,
      logicalCpus: 6,
      cpuUsage: 0,
      storage: [
        { id: "shared", shared: true, totalBytes: 100, availableBytes: 60 },
      ],
    },
  ];
  const result = summarizeCapacity({ nodes });
  assert.equal(result.cpuUsage, 0.25);
  assert.equal(result.storageBytes, 100);
  assert.equal(result.availableStorageBytes, 60);
  assert.equal(result.memoryBytes, undefined);
  assert.equal(result.oldestTimestamp, 100);
  nodes[1].cluster = "b";
  assert.equal(summarizeCapacity({ nodes }).storageBytes, 200);
});
