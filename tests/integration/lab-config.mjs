import { openSync, fstatSync, readSync, closeSync } from "node:fs";
import { integrationConfig } from "./config.mjs";

/** Validates an explicit disposable-resource manifest without retaining credentials in it. */
export function validateLabFixture(value) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    value.disposable !== true
  ) {
    throw new Error("A disposable lab fixture is required.");
  }
  if (
    typeof value.pool !== "string" ||
    !/^pvekit-test-[a-z0-9-]+$/.test(value.pool)
  ) {
    throw new Error("A dedicated pvekit-test resource pool is required.");
  }
  if (
    typeof value.storage !== "string" ||
    !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(value.storage)
  ) {
    throw new Error("A dedicated valid lab storage ID is required.");
  }
  if (
    !Array.isArray(value.vmids) ||
    value.vmids.length !== 4 ||
    new Set(value.vmids).size !== 4 ||
    value.vmids.some(
      (id) => !Number.isSafeInteger(id) || id < 100 || id > 999999999,
    )
  ) {
    throw new Error("Exactly four isolated target VMIDs are required.");
  }
  if (
    !Number.isSafeInteger(value.qemuTemplate) ||
    value.qemuTemplate < 100 ||
    value.vmids.includes(value.qemuTemplate)
  ) {
    throw new Error("A separate QEMU source template ID is required.");
  }
  if (
    typeof value.lxcTemplate !== "string" ||
    !/^[a-zA-Z][a-zA-Z0-9_-]*:vztmpl\//.test(value.lxcTemplate)
  ) {
    throw new Error("A qualified LXC template volume is required.");
  }
  const features = value.features ?? [];
  const allowed = [
    "network",
    "firewall",
    "sdn",
    "sdn-apply",
    "ceph",
    "certificates",
    "access",
    "cloud-init",
    "guest-agent",
    "console",
    "backup-restore",
    "ha",
    "replication",
  ];
  if (
    !Array.isArray(features) ||
    features.some((name) => !allowed.includes(name))
  ) {
    throw new Error("Unknown disposable lab feature.");
  }
  if (features.includes("backup-restore") && !value.backupStorage) {
    throw new Error("Backup/restore requires a dedicated backup storage.");
  }
  if (features.includes("replication") && !value.replicationTarget) {
    throw new Error("Replication requires an explicit compatible target node.");
  }
  if (
    features.includes("network") &&
    (typeof value.bridge !== "string" ||
      !/^[a-zA-Z0-9_.-]+$/.test(value.bridge))
  ) {
    throw new Error("Network testing requires a dedicated bridge.");
  }
  if (
    features.some((name) =>
      ["sdn", "sdn-apply", "ceph", "certificates"].includes(name),
    ) &&
    value.isolatedCluster !== true
  ) {
    throw new Error(
      "Cluster-wide scenarios require explicit isolatedCluster=true.",
    );
  }
  if (features.includes("sdn-apply") && !features.includes("sdn")) {
    throw new Error("SDN apply requires the SDN scenario.");
  }
  if (
    features.includes("certificates") &&
    (value.allowManagementCertificateReplacement !== true ||
      !value.certificateChain ||
      !value.certificateKey)
  ) {
    throw new Error(
      "Certificate replacement needs explicit intent and trusted local chain/key paths.",
    );
  }
  return structuredClone({ ...value, features });
}
/** Loads mutation configuration only after two explicit authorization controls; disabled means no file or network access. */
export function disposableConfig(environment) {
  if (
    environment.PVEKIT_INTEGRATION !== "authorized-disposable" ||
    environment.PVEKIT_ALLOW_MUTATIONS !==
      "I_AUTHORIZE_DISPOSABLE_RESOURCE_CREATION"
  ) {
    return undefined;
  }
  if (!environment.PVEKIT_LAB_FIXTURE || !environment.PVEKIT_LAB_JOURNAL) {
    throw new Error(
      "Disposable testing requires a fixture and a new local operation journal path.",
    );
  }
  const credentials = integrationConfig({
    ...environment,
    PVEKIT_INTEGRATION: "authorized-read-only",
  });
  const content = readLabFile(environment.PVEKIT_LAB_FIXTURE, 65536);
  if (content.length > 65536) {
    throw new Error("Lab fixture exceeds the size bound.");
  }
  return {
    credentials,
    fixture: validateLabFixture(JSON.parse(content.toString("utf8"))),
    journal: environment.PVEKIT_LAB_JOURNAL,
  };
}

/** Reads a trusted regular lab file with an actual byte bound and deterministic descriptor cleanup. */
export function readLabFile(path, maximum) {
  const descriptor = openSync(path, "r");
  try {
    const stat = fstatSync(descriptor);
    if (!stat.isFile() || stat.size > maximum) {
      throw new Error("Lab file exceeds its regular-file size bound.");
    }
    const buffer = Buffer.alloc(maximum + 1);
    let total = 0;
    while (total < buffer.length) {
      const bytes = readSync(
        descriptor,
        buffer,
        total,
        buffer.length - total,
        total,
      );
      if (bytes === 0) {
        break;
      }
      total += bytes;
    }
    if (total > maximum) {
      throw new Error("Lab file grew beyond its size bound.");
    }
    return buffer.subarray(0, total);
  } finally {
    closeSync(descriptor);
  }
}
