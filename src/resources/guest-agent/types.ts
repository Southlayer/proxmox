/** Native guest record with all unknown/version-specific properties retained. */
export interface GuestRecord {
  /** Exact native fields; potentially sensitive, never automatically logged. */
  raw: Readonly<Record<string, unknown>>;
}
/** One command reported by the installed guest agent. */
export interface GuestCommand extends GuestRecord {
  /** Native QGA command name, usually guest-prefixed. */
  name: string;
  /** Whether the guest enabled this command. */
  enabled: boolean;
}
/** Capabilities reported on demand, without a permanent capability cache. */
export interface GuestCapabilities extends GuestRecord {
  /** Installed guest agent version. */
  version: string;
  /** Reported commands; availability varies by OS and agent build. */
  commands: readonly GuestCommand[];
}
/** Guest OS fields are optional rather than invented from hypervisor metadata. */
export interface GuestOSInfo extends GuestRecord {
  /** OS identifier. */
  id?: string | undefined;
  /** OS display name. */
  name?: string | undefined;
  /** Native version string. */
  version?: string | undefined;
  /** Native kernel release. */
  kernelRelease?: string | undefined;
  /** Human-readable OS release. */
  prettyName?: string | undefined;
  /** Machine-readable OS version. */
  versionId?: string | undefined;
  /** Native kernel version. */
  kernelVersion?: string | undefined;
  /** Guest machine architecture. */
  machine?: string | undefined;
  /** OS variant display name. */
  variant?: string | undefined;
  /** Machine-readable OS variant. */
  variantId?: string | undefined;
}
/** Guest-reported hostname with future native fields retained. */
export interface GuestHostname extends GuestRecord {
  /** Native host-name value, not the configured hypervisor VM name. */
  hostname: string;
}
/** Guest network address, with native family and prefix. */
export interface GuestIPAddress extends GuestRecord {
  /** IPv4 or IPv6 as reported by QGA. */
  family: string;
  /** Guest IP address. */
  address: string;
  /** Native network prefix length. */
  prefix: number;
}
/** One reported guest interface, not a host bridge configuration. */
export interface GuestNetworkInterface extends GuestRecord {
  /** Guest device name. */
  name: string;
  /** MAC address, when reported. */
  mac?: string | undefined;
  /** Reported addresses; absence remains undefined. */
  addresses?: readonly GuestIPAddress[] | undefined;
}
/** Filesystem utilization in native bytes, where reported. */
export interface GuestFilesystem extends GuestRecord {
  /** Guest filesystem name. */
  name: string;
  /** Guest mountpoint. */
  mountpoint: string;
  /** Filesystem type. */
  type: string;
  /** Used bytes, if available. */
  usedBytes?: number | undefined;
  /** Total bytes, if available. */
  totalBytes?: number | undefined;
}
