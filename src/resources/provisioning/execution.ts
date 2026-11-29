import {
  ProxmoxError,
  ProxmoxCancellationError,
  throwValidationError,
} from "../../errors.js";
import type { ReadOptions } from "../../shared/data.js";
/** Explicit application operation; never retried or implicitly rolled back. */
export interface ProvisioningStep {
  /** Unique stable stage ID for application checkpoints. */ id: string;
  /** Explicit stage side effects; must honor signal. */ run: (
    options: ReadOptions,
  ) => Promise<void>;
}
/** Safe checkpoint evidence, without payloads, passwords or guest command output. */
export interface ProvisioningStage {
  /** Stable stage ID. */ id: string;
  /** Local execution status, not a claim of remote rollback. */ status:
    "pending" | "running" | "completed" | "failed";
  /** Start wall-clock milliseconds. */ startedAt?: number;
  /** Finish wall-clock milliseconds. */ finishedAt?: number;
  /** Stable error code only. */ code?: string;
  /** Submitted remote operation may have executed. */ outcomeUnknown?: boolean;
}
/** Demand-driven single execution; caller owns checkpoint persistence and reconciliation. */
export class ProvisioningExecution {
  private readonly steps: readonly ProvisioningStep[];
  private readonly stages: ProvisioningStage[];
  private running: Promise<readonly ProvisioningStage[]> | undefined;
  /** Captures a finite, validated sequence without executing it or starting timers. */
  constructor(steps: readonly ProvisioningStep[]) {
    if (
      !Array.isArray(steps) ||
      steps.length > 1000 ||
      steps.some(
        (step) =>
          !step ||
          typeof step.id !== "string" ||
          !step.id.length ||
          typeof step.run !== "function",
      ) ||
      new Set(steps.map((step) => step.id)).size !== steps.length
    ) {
      throwValidationError("parameters", "format");
    }
    this.steps = steps.map((step) => ({ ...step }));
    this.stages = steps.map((step) => ({ id: step.id, status: "pending" }));
  }
  /** Returns bounded defensive checkpoint snapshots; never restarts an interrupted stage. */
  snapshot(): readonly ProvisioningStage[] {
    return structuredClone(this.stages);
  }
  /** Executes once in order; subsequent calls share the same result/failure and never replay writes. */
  wait(options: ReadOptions = {}): Promise<readonly ProvisioningStage[]> {
    this.running ??= this.execute(options);
    return this.running;
  }
  /** Advances explicit stages; cancellation never deletes resources or terminates remote guest processes. */
  private async execute(
    options: ReadOptions,
  ): Promise<readonly ProvisioningStage[]> {
    for (const [index, step] of this.steps.entries()) {
      if (options.signal?.aborted) {
        throw new ProxmoxCancellationError();
      }
      const stage = this.stages[index];
      if (!stage) {
        throwValidationError("parameters", "format");
      }
      stage.status = "running";
      stage.startedAt = Date.now();
      try {
        await step.run(options);
        stage.status = "completed";
        stage.finishedAt = Date.now();
      } catch (error) {
        stage.status = "failed";
        stage.finishedAt = Date.now();
        stage.code =
          error instanceof ProxmoxError ? error.code : "operation-failed";
        stage.outcomeUnknown =
          error instanceof ProxmoxError ? error.outcomeUnknown : true;
        throw new ProxmoxError(
          "api",
          "Provisioning stage failed; inspect execution snapshot and reconcile explicitly.",
          undefined,
          stage.outcomeUnknown,
        );
      }
    }
    return this.snapshot();
  }
}
