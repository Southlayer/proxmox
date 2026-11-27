import { ProxmoxResponseError } from "../../errors.js";
import {
  responseObject,
  textField,
  numberField,
  optionalText,
  optionalBoolean,
  responseArray,
} from "../../shared/data.js";
import type { GuestRecord } from "./types.js";

/** Logged-in guest session, not a Proxmox user account. */
export interface GuestUser extends GuestRecord {
  /** Guest account name. */
  username: string;
  /** Unix login timestamp in seconds. */
  loginTime: number;
  /** Windows domain, where reported. */
  domain?: string | undefined;
}
/** Guest timezone with UTC offset in seconds. */
export interface GuestTimezone extends GuestRecord {
  /** Native timezone name, if available. */
  zone?: string | undefined;
  /** UTC offset in seconds. */
  offset: number;
}
/** Guest-visible disk metadata; not a Proxmox storage volume. */
export interface GuestDisk extends GuestRecord {
  /** Guest device name. */
  name: string;
  /** Whether this is a partition. */
  partition: boolean;
  /** Native dependency names when available. */
  dependencies?: readonly string[] | undefined;
  /** Guest device alias, if reported. */
  alias?: string | undefined;
}
/** Guest hotpluggable memory block or vCPU state. */
export interface GuestOnlineResource extends GuestRecord {
  /** Native physical memory block index or logical CPU identifier. */
  index: number;
  /** Whether currently online. */
  online: boolean;
  /** Whether the guest permits taking it offline, if reported. */
  canOffline?: boolean | undefined;
}
/** Requires an actual native boolean or 0/1; absence is not false. */
function requiredBoolean(
  data: Record<string, unknown>,
  field: string,
): boolean {
  const value = optionalBoolean(data, field);
  if (value === undefined) {
    throw new ProxmoxResponseError();
  }
  return value;
}
/** Parses a native logged-in session without changing guest state. */
export function guestUser(value: unknown): GuestUser {
  const data = responseObject(value);
  return {
    username: textField(data, "user"),
    loginTime: numberField(data, "login-time"),
    domain: optionalText(data, "domain"),
    raw: { ...data },
  };
}
/** Parses a native timezone offset, preserving an absent name. */
export function guestTimezone(value: unknown): GuestTimezone {
  const data = responseObject(value);
  return {
    zone: optionalText(data, "zone"),
    offset: numberField(data, "offset"),
    raw: { ...data },
  };
}
/** Validates one native dependency string without coercion. */
function dependency(value: unknown): string {
  if (typeof value !== "string") {
    throw new ProxmoxResponseError();
  }
  return value;
}
/** Parses guest disk metadata; detailed addresses/SMART data remain in raw. */
export function guestDisk(value: unknown): GuestDisk {
  const data = responseObject(value);
  return {
    name: textField(data, "name"),
    partition: requiredBoolean(data, "partition"),
    dependencies:
      data.dependencies === undefined
        ? undefined
        : responseArray(data.dependencies, dependency),
    alias: optionalText(data, "alias"),
    raw: { ...data },
  };
}
/** Parses an online/offline guest resource using its verified native index field. */
export function onlineResource(
  value: unknown,
  indexField: string,
): GuestOnlineResource {
  const data = responseObject(value);
  const index = numberField(data, indexField);
  if (!Number.isSafeInteger(index) || index < 0) {
    throw new ProxmoxResponseError();
  }
  return {
    index,
    online: requiredBoolean(data, "online"),
    canOffline: optionalBoolean(data, "can-offline"),
    raw: { ...data },
  };
}
