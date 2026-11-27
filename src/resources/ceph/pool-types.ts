import type { ReadOptions } from "../../shared/data.js";
/** Verified native replicated pool settings; hints do not reserve capacity. */
export interface CephPoolSettings {
  /** Explicit replica count, 1–7; supply together with minSize. */ size?: number;
  /** Explicit minimum replica count; supply with size to avoid native reset semantics. */ minSize?: number;
  /** Native PG count, 1–32768. */ pgNum?: number;
  /** Native minimum PG autoscaler count, 0–32768. */ pgNumMin?: number;
  /** Existing native CRUSH rule name. */ crushRule?: string;
  /** Native associated application. */ application?: "rbd" | "cephfs" | "rgw";
  /** Explicit native autoscaler policy. */ pgAutoscaleMode?:
    "on" | "off" | "warn";
  /** Native autoscaler capacity hint: decimal number with optional K/M/G/T suffix; not a quota. */ targetSize?: string;
  /** Native autoscaler target ratio, not a guaranteed capacity allocation. */ targetSizeRatio?: number;
}
/** Native erasure coding creates a data pool plus an accompanying replicated metadata pool. */
export interface CephErasureCoding {
  /** Native k, at least two data chunks. */ dataChunks: number;
  /** Native m, at least one coding chunk. */ codingChunks: number;
  /** Native CRUSH failure domain, if overriding host. */ failureDomain?: string;
  /** Native CRUSH device class. */ deviceClass?: string;
  /** Existing profile; native verifies it exists. Omission may create a native profile. */ profile?: string;
}
/** Explicit pool creation; storage registration is always a separate Phase 7 operation. */
export interface CephPoolConfiguration extends CephPoolSettings {
  /** Explicit new pool identity. EC creates name-data and name-metadata. */ name: string;
  /** Optional native RBD erasure coding; replication options then apply to its metadata pool. */ erasureCoding?: CephErasureCoding;
}
/** Native pool discovery/status evidence, with no invented capacity or replication defaults. */
export interface CephPoolInfo {
  /** Native pool identity. */ name: string;
  /** Native numeric pool ID. */ id: number;
  /** Native pool type when reported by list; status need not include it. */ type?:
    string | undefined;
  /** Native current replication size. */ size?: number | undefined;
  /** Native current minimum replication size. */ minSize?: number | undefined;
  /** Native PG count. */ pgNum?: number | undefined;
  /** Native minimum PG count. */ pgNumMin?: number | undefined;
  /** Native autoscaler mode. */ pgAutoscaleMode?: string | undefined;
  /** Native numeric CRUSH rule ID. */ crushRule?: number | undefined;
  /** Human-readable CRUSH rule name, when supplied. */ crushRuleName?:
    string | undefined;
  /** Native current used bytes when available. */ usedBytes?:
    number | undefined;
  /** Native used-capacity ratio, 0–1, when available. */ usedRatio?:
    number | undefined;
  /** Utilization percentage, explicitly converted from native ratio ×100. */ percentUsed?:
    number | undefined;
  /** Native target bytes hint, not quota/free capacity. */ targetBytes?:
    number | undefined;
  /** Complete native status/list evidence including verbose statistics and application metadata. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Explicit replica-reduction opt-in; no native pool digest is exposed by the pinned API. */
export interface CephPoolUpdateOptions extends ReadOptions {
  /** Allow an explicitly requested replica/minimum reduction after current-state inspection. Not an atomic guarantee. */ allowReplicationReduction?: boolean;
}
/** Explicit pool destruction; storage definitions and EC profiles are retained unless separately requested. */
export interface CephPoolDeleteOptions extends ReadOptions {
  /** Acknowledge irreversible pool data loss. */ destroy: true;
  /** Explicitly bypass native in-use checks. Dangerous; default false. */ force?: boolean;
  /** Explicitly remove the native EC profile when applicable; default false. */ removeErasureProfile?: boolean;
}
