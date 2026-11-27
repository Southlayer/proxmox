import { ProxmoxResponseError } from "../../errors.js";
import {
  responseObject,
  optionalText,
  optionalNumber,
  optionalBoolean,
} from "../../shared/data.js";
/** Captured output cap, subordinate to the transport's independent response cap. */
const MAX_OUTPUT_BYTES = 256 * 1024;
/** One direct exec-status response; absent fields are never synthesized. */
export interface GuestProcessStatus {
  /** Whether the agent reports that execution ended. */
  exited: boolean;
  /** Native exit code when normally terminated. */
  exitCode?: number | undefined;
  /** Native signal or Windows exception code, when provided. */
  signal?: number | undefined;
  /** Plain text already decoded by Proxmox; never Base64-decoded again. */
  stdout?: string | undefined;
  /** Plain text already decoded by Proxmox. */
  stderr?: string | undefined;
  /** Native output capture truncation, if reported. */
  stdoutTruncated?: boolean | undefined;
  /** Native error capture truncation, if reported. */
  stderrTruncated?: boolean | undefined;
  /** Sensitive native response, never logged by the SDK. */
  raw: Readonly<Record<string, unknown>>;
}

/** Validates direct exec-status fields, including PVE's numeric booleans. */
export function processStatus(value: unknown): GuestProcessStatus {
  const data = responseObject(value);
  const exited = optionalBoolean(data, "exited");
  const stdout = optionalText(data, "out-data");
  const stderr = optionalText(data, "err-data");
  const exitCode = optionalNumber(data, "exitcode");
  const signal = optionalNumber(data, "signal");
  if (
    exited === undefined ||
    (stdout !== undefined && Buffer.byteLength(stdout) > MAX_OUTPUT_BYTES) ||
    (stderr !== undefined && Buffer.byteLength(stderr) > MAX_OUTPUT_BYTES) ||
    (exitCode !== undefined && !Number.isSafeInteger(exitCode)) ||
    (signal !== undefined && !Number.isSafeInteger(signal))
  ) {
    throw new ProxmoxResponseError();
  }
  return {
    exited,
    exitCode,
    signal,
    stdout,
    stderr,
    stdoutTruncated: optionalBoolean(data, "out-truncated"),
    stderrTruncated: optionalBoolean(data, "err-truncated"),
    raw: { ...data },
  };
}
