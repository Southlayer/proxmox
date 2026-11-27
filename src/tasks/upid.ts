import { throwValidationError } from "../errors.js";
import { requireRecord } from "../core/validation.js";
import type { UpidInfo, TaskReference } from "./types.js";

/** SDK input-size limit, not an upstream maximum. */
const MAX_UPID_LENGTH = 8192;
/** Pinned PVE::UPID::decode grammar; process-start is 8–9 hex digits. */
const UPID_PATTERN =
  /^UPID:([a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?):([0-9A-Fa-f]{8}):([0-9A-Fa-f]{8,9}):([0-9A-Fa-f]{8}):([^:\s/]+):([^:\s/]*):([^:\s/]+):$/;

/**
 * Parses a native UPID without network activity or filesystem access.
 * @param upid - Complete identifier, including the terminal colon.
 * @returns Immutable native metadata; preserves original UPID spelling.
 * @throws {ProxmoxValidationError} For invalid identifiers or SDK input size limit (8192 chars).
 */
export function parseUPID(upid: string): Readonly<UpidInfo> {
  if (
    typeof upid !== "string" ||
    upid.length > MAX_UPID_LENGTH ||
    /[\\\u0000-\u001f\u007f]/u.test(upid)
  ) {
    throwValidationError("parameters", "format");
  }
  const match = UPID_PATTERN.exec(upid);
  if (!match) {
    throwValidationError("parameters", "format");
  }
  const [, node, pid, pstart, starttime, type, id, user] = match;
  // The successful full grammar match guarantees all eight captures exist.
  if (
    node === undefined ||
    pid === undefined ||
    pstart === undefined ||
    starttime === undefined ||
    type === undefined ||
    id === undefined ||
    user === undefined
  ) {
    throwValidationError("parameters", "format");
  }
  return Object.freeze({
    upid,
    node,
    pid: Number.parseInt(pid, 16),
    pstart: Number.parseInt(pstart, 16),
    starttime: Number.parseInt(starttime, 16),
    type,
    id,
    user,
  });
}
/** Validates persisted references and prevents node/UPID mismatches without restoring credentials. */
export function parseTaskReference(
  reference: TaskReference,
): Readonly<UpidInfo> {
  requireRecord(reference, "parameters");
  if (reference.version !== 1 || typeof reference.upid !== "string") {
    throwValidationError("parameters", "format");
  }
  const info = parseUPID(reference.upid);
  if (reference.node !== info.node) {
    throwValidationError("parameters", "format");
  }
  return info;
}
