import { ProxmoxError, throwValidationError } from "../../errors.js";
import { ConfigurationPlan } from "./index.js";
/** Safe native submission outcome; acknowledgements are not configuration convergence. */
export interface ConfigurationApplication<T> {
  /** Local submission classification, never automatic rollback/retry. */ status:
    "not-submitted" | "acknowledged" | "submitted" | "failed" | "unknown";
  /** Original native task/null acknowledgement when received. */ result?: T;
  /** Safe error category; native messages/payloads are excluded. */ errorCode?: string;
  /** True when actual native state requires explicit observation/reconciliation. */ reconciliationRequired: boolean;
  /** One native configuration batch; fields are not falsely represented as atomic independent operations. */ operations: readonly {
    /** Native operation identity. */ id: string;
    /** Explicit managed option names, no values. */ fields: readonly string[];
    /** Native operation order is internal, not SDK-orchestrated. */ ordering: "single-native-batch";
  }[];
}
/** Reports partial/unknown native submission safely while preserving the legacy apply() return contract. */
export async function applyConfigurationDetailed<T>(
  plan: ConfigurationPlan,
  apply: () => Promise<T>,
): Promise<ConfigurationApplication<T>> {
  if (!(plan instanceof ConfigurationPlan)) {
    throwValidationError("parameters", "format");
  }
  const previouslySubmitted = plan.wasSubmitted();
  const operations = [
    {
      id: "native-configuration",
      fields: [...Object.keys(plan.configuration()), ...plan.remove],
      ordering: "single-native-batch" as const,
    },
  ];
  try {
    const result = await apply();
    return {
      status: result === null ? "acknowledged" : "submitted",
      result,
      reconciliationRequired: true,
      operations,
    };
  } catch (error) {
    const submitted = !previouslySubmitted && plan.wasSubmitted();
    let status: ConfigurationApplication<T>["status"] = "not-submitted";
    if (submitted) {
      status =
        error instanceof ProxmoxError && !error.outcomeUnknown
          ? "failed"
          : "unknown";
    }
    return {
      status,
      errorCode:
        error instanceof ProxmoxError ? error.code : "operation-failed",
      reconciliationRequired: submitted,
      operations,
    };
  }
}
