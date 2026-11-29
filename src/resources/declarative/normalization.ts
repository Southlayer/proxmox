import { storageBytes } from "../qemu/units.js";
/** Canonicalizes only verified unordered native compounds; unknown/escaped/duplicate forms stay exact. */
export function normalizeConfigurationValue(
  key: string,
  value: unknown,
): unknown {
  if (
    key === "agent" &&
    (typeof value === "boolean" || value === 0 || value === 1)
  ) {
    return `enabled=${Number(value)}`;
  }
  if (
    typeof value !== "string" ||
    !/^(?:cpu|agent|machine|boot|startup|features|rootfs|(?:net|scsi|sata|ide|virtio|mp|efidisk|tpmstate)\d+)$/.test(
      key,
    ) ||
    value.includes("\\")
  ) {
    return value;
  }
  const disk = /^(?:scsi|sata|ide|virtio|efidisk|tpmstate)\d+$/.test(key);
  let defaultKey: string | undefined;
  if (key === "cpu") {
    defaultKey = "cputype";
  } else if (key === "agent") {
    defaultKey = "enabled";
  } else if (disk) {
    defaultKey = "file";
  } else if (key === "rootfs" || /^mp\d+$/.test(key)) {
    defaultKey = "volume";
  }
  const fields = new Map<string, string>();
  for (const [index, atom] of value.split(",").entries()) {
    const separator = atom.indexOf("=");
    let name: string;
    let content: string;
    if (separator < 0) {
      if (index !== 0 || !defaultKey) {
        return value;
      }
      name = defaultKey;
      content = atom;
    } else {
      name = atom.slice(0, separator);
      content = atom.slice(separator + 1);
    }
    if (disk && name === "volume") {
      name = "file";
    }
    if (!name || fields.has(name)) {
      return value;
    }
    if (name === "size") {
      try {
        content = String(
          storageBytes(content as import("../qemu/units.js").StorageSize),
        );
      } catch {
        return value;
      }
    }
    fields.set(name, content);
  }
  return [...fields]
    .sort(([left], [right]) => {
      if (left < right) {
        return -1;
      }
      if (left > right) {
        return 1;
      }
      return 0;
    })
    .map(([name, content]) => `${name}=${content}`)
    .join(",");
}
