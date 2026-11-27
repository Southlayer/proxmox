import {
  responseObject,
  responseArray,
  textField,
  numberField,
  optionalText,
  optionalNumber,
  optionalBoolean,
} from "../../shared/data.js";
import { ProxmoxResponseError } from "../../errors.js";
import type { CephOSDInfo, CephOSDTree, CephOSDMetadata } from "./osd-types.js";
/** Maximum topology nodes visited, also protecting caller-injected transports from cyclic/unbounded trees. */
const MAX_TOPOLOGY_NODES = 10_000;
/** Parses one native OSD leaf; remote device paths are metadata, never opened locally. */
function parseOSD(data: Record<string, unknown>): CephOSDInfo {
  const id = numberField(data, "id");
  if (!Number.isSafeInteger(id) || id < 0) {
    throw new ProxmoxResponseError();
  }
  return {
    id,
    name: textField(data, "name"),
    host: optionalText(data, "host"),
    status: optionalText(data, "status"),
    in: optionalBoolean(data, "in"),
    crushWeight: optionalNumber(data, "crush_weight"),
    reweight: optionalNumber(data, "reweight"),
    deviceClass: optionalText(data, "device_class"),
    device: optionalText(data, "blfsdev"),
    dbDevice: optionalText(data, "dbdev"),
    walDevice: optionalText(data, "waldev"),
    totalBytes: optionalNumber(data, "total_space"),
    usedBytes: optionalNumber(data, "bytes_used"),
    percentUsed: optionalNumber(data, "percent_used"),
    commitLatencyMs: optionalNumber(data, "commit_latency_ms"),
    applyLatencyMs: optionalNumber(data, "apply_latency_ms"),
    placementGroups: optionalNumber(data, "pgs"),
    raw: { ...data },
  };
}
/** Preserves native CRUSH topology while collecting OSD leaves iteratively with a strict visit bound. */
export function parseOSDTree(value: unknown): CephOSDTree {
  const data = responseObject(value);
  const root = responseObject(data.root);
  const pending: unknown[] = [root];
  const seen = new WeakSet<object>();
  const osds: CephOSDInfo[] = [];
  const identifiers = new Set<number>();
  let visited = 0;
  while (pending.length > 0) {
    const node = responseObject(pending.pop());
    visited++;
    if (visited > MAX_TOPOLOGY_NODES || seen.has(node)) {
      throw new ProxmoxResponseError();
    }
    const id = optionalNumber(node, "id");
    if (id !== undefined && !Number.isSafeInteger(id)) {
      throw new ProxmoxResponseError();
    }
    optionalText(node, "name");
    optionalText(node, "type");
    optionalBoolean(node, "leaf");
    seen.add(node);
    if (node.type === "osd") {
      const osd = parseOSD(node);
      if (identifiers.has(osd.id)) {
        throw new ProxmoxResponseError();
      }
      identifiers.add(osd.id);
      osds.push(osd);
    }
    if (node.children !== undefined) {
      if (
        !Array.isArray(node.children) ||
        node.children.length + pending.length > MAX_TOPOLOGY_NODES
      ) {
        throw new ProxmoxResponseError();
      }
      // Reverse insertion preserves native traversal order without recursive call-stack growth.
      for (let index = node.children.length - 1; index >= 0; index--) {
        pending.push(node.children[index]);
      }
    }
  }
  return {
    root: { ...root },
    osds,
    flags: optionalText(data, "flags"),
    raw: { ...data },
  };
}
/** Validates the native OSD metadata/device contract without leaking paths or data in errors. */
export function parseOSDMetadata(value: unknown): CephOSDMetadata {
  const data = responseObject(value);
  const osd = responseObject(data.osd);
  const encrypted = optionalBoolean(osd, "encrypted");
  if (encrypted === undefined) {
    throw new ProxmoxResponseError();
  }
  const devices = responseArray(data.devices, (value) => {
    const device = responseObject(value);
    const supportsDiscard = optionalBoolean(device, "support_discard");
    if (supportsDiscard === undefined) {
      throw new ProxmoxResponseError();
    }
    return {
      role: textField(device, "device"),
      path: textField(device, "dev_node"),
      physicalDevices: textField(device, "physical_device"),
      sizeBytes: numberField(device, "size"),
      supportsDiscard,
      type: textField(device, "type"),
      raw: { ...device },
    };
  });
  return {
    id: numberField(osd, "id"),
    host: textField(osd, "hostname"),
    memoryBytes: numberField(osd, "mem_usage"),
    encrypted,
    devices,
    raw: { ...data },
  };
}
