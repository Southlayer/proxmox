import type { ReadOptions } from "../../shared/data.js";
/** Optional application metadata and immutable administrative restrictions. */
export interface FleetRegistration {
  /** Free-form application region. */ region?: string;
  /** Free-form application location. */ location?: string;
  /** Application labels; never native authorization. */ labels?: Readonly<
    Record<string, string>
  >;
  /** Transfer client shutdown responsibility explicitly; default false. */ owned?: boolean;
  /** Placement restrictions do not restrict ordinary administration. */ placement?: {
    /** Exclude this cluster from planning. */ enabled?: boolean;
    /** Candidate node allowlist. */ allowedNodes?: readonly string[];
    /** Candidate node denylist. */ excludeNodes?: readonly string[];
  };
}
/** Read filters and partial-failure policy, independent of infrastructure authorization. */
export interface FleetOptions extends ReadOptions {
  /** Exact cluster IDs. */ clusters?: readonly string[];
  /** Exact region; clusters without metadata do not match. */ region?: string;
  /** Exact location. */ location?: string;
  /** Required application labels. */ labels?: Readonly<Record<string, string>>;
  /** Throw a safe aggregate error if any selected cluster fails. */ strict?: boolean;
  /** Whole operation deadline in milliseconds. */ timeoutMs?: number;
}
/** One cluster-qualified result without credential-bearing error objects. */
export type FleetObservation<T> = {
  /** Stable cluster ID. */ cluster: string;
  /** Observation wall-clock milliseconds. */ timestamp: number;
} & (
  | {
      /** Successful collection. */ available: true;
      /** Native resource-specific result. */ value: T;
    }
  | {
      /** Failed collection, never an empty successful inventory. */ available: false;
      /** Safe SDK error code, without remote messages. */ code: string;
    }
);
