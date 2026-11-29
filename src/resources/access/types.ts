/** Native user settings. Groups replace membership unless append is requested on update. */
export interface UserConfig {
  /** Enable login; false disables the account. */ enable?: boolean;
  /** Expiry in Unix seconds; zero means no expiry. */ expire?: number;
  /** First name. */ firstname?: string;
  /** Last name. */ lastname?: string;
  /** Email address. */ email?: string;
  /** Description. */ comment?: string;
  /** Native comma-separated group IDs. */ groups?: string;
  /** Native authentication key settings. */ keys?: string;
}
/** Native group settings; membership is managed through users. */
export interface GroupConfig {
  /** Description. */ comment?: string;
}
/** Custom native role privilege definition. */
export interface RoleConfig {
  /** Native comma-separated privilege names; upstream validates the catalog. */ privs?: string;
}
/** API token metadata; secret generation is distinct from ACL assignment. */
export interface TokenConfig {
  /** Expiry in Unix seconds; zero follows native token-lifetime policy. */ expire?: number;
  /** Privilege separation; defaults to true on creation. */ privsep?: boolean;
  /** Description. */ comment?: string;
}
/** Explicit ACL assignment/removal targets and native propagation. */
export interface ACLConfig {
  /** Absolute native resource ACL path. */ path: string;
  /** Comma-separated native role IDs. */ roles: string;
  /** Comma-separated user IDs. */ users?: string;
  /** Comma-separated group IDs. */ groups?: string;
  /** Comma-separated full token IDs. */ tokens?: string;
  /** Inherit to descendants; native default true. */ propagate?: boolean;
}
