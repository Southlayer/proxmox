import { randomUUID } from "node:crypto";
import {
  ProxmoxError,
  ProxmoxCancellationError,
  throwValidationError,
} from "../../errors.js";
import { operationParameters } from "../qemu/requests.js";
import type { ReadOptions } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { TaskReference } from "../../tasks/types.js";
/** Native task tracking context; does not expose logs or retain sensitive native output. */
export interface ProvisioningContext {
  /** Records safe guest PID/exit evidence; never implies local cancellation terminated it. */ process: (
    pid: number,
    exitCode?: number,
  ) => void;
  /** Records a credential-free task reference and explicitly waits for native completion. */ wait: (
    task: ProxmoxTask,
  ) => Promise<void>;
}
/** Explicit application operation; never retried or implicitly rolled back. */
export interface ProvisioningStep {
  /** Unique stable stage ID for application checkpoints. */ id: string;
  /** Read-only preflight/readiness or explicit mutation; omitted means mutation. */ kind?:
    "read" | "write";
  /** Explicit stage side effects; must honor signal. */ run: (
    options: ReadOptions,
    context: ProvisioningContext,
  ) => Promise<void>;
}
/** Safe checkpoint evidence, without passwords or guest command output. */
export interface ProvisioningStage {
  /** Stable stage ID. */ id: string;
  /** Local status; never proof of remote rollback. */ status:
    "pending" | "running" | "completed" | "failed";
  /** Wall-clock start milliseconds. */ startedAt?: number;
  /** Wall-clock finish milliseconds. */ finishedAt?: number;
  /** Safe error category. */ code?: string;
  /** Remote operation may have executed. */ outcomeUnknown?: boolean;
  /** Credential-free native operation reference, recorded before monitoring. */ task?: TaskReference;
  /** Known native guest PID, never a host UPID. */ guestPid?: number;
  /** Native guest exit code, if available. */ guestExitCode?: number;
  /** Native parser percentage, not a fabricated universal progress value. */ percent?:
    number | null;
}
/** Application-owned portable checkpoint; desired configurations and credentials are deliberately absent. */
export interface ProvisioningCheckpoint {
  /** Checkpoint schema version. */ version: 1;
  /** Explicit stable run identity; not a persisted scheduler job. */ executionId: string;
  /** Caller/resource identity bound when execution was constructed. */ identity: string;
  /** Defensive stage evidence. */ stages: readonly ProvisioningStage[];
}
/** Explicit read-only reconciliation decisions; an unknown outcome must remain blocked. */
export interface ProvisioningReconciliation {
  /** Verifies resource/cluster identity against actual observations before any continuation. */ verifyIdentity: (
    checkpoint: ProvisioningCheckpoint,
    options: ReadOptions,
  ) => Promise<boolean>;
  /** Verifies every stage, even locally completed ones; not-submitted explicitly authorizes its first/reconciled submission. */ reconcile: (
    stage: ProvisioningStage,
    options: ReadOptions,
  ) => Promise<"completed" | "not-submitted" | "blocked">;
}
/** Optional caller-owned identity for reconstruction with independently retained plans. */
export interface ProvisioningIdentity {
  /** Stable application run ID, defaults to a random UUID. */ executionId?: string;
  /** Explicit resource identity, defaults to generic application workflow. */ identity?: string;
}
/** Demand-driven single execution; caller owns checkpoint persistence and reconciliation. */
export class ProvisioningExecution {
  private readonly steps: readonly ProvisioningStep[];
  private readonly stages: ProvisioningStage[];
  private readonly executionId: string;
  private readonly identity: string;
  private running: Promise<readonly ProvisioningStage[]> | undefined;
  private settled = false;
  private recovery:
    | {
        /** Caller-owned safe evidence to verify. */ checkpoint: ProvisioningCheckpoint;
        /** Explicit native observation callbacks. */ verification: ProvisioningReconciliation;
      }
    | undefined;
  /** Captures a finite validated sequence without executing it or starting timers. */
  constructor(
    steps: readonly ProvisioningStep[],
    identity: ProvisioningIdentity = {},
  ) {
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
    if (
      (identity.executionId !== undefined &&
        (typeof identity.executionId !== "string" || !identity.executionId)) ||
      (identity.identity !== undefined &&
        (typeof identity.identity !== "string" || !identity.identity))
    ) {
      throwValidationError("parameters", "format");
    }
    this.executionId = identity.executionId ?? randomUUID();
    this.identity = identity.identity ?? "application-workflow";
    this.steps = steps.map((step) => ({ ...step }));
    this.stages = steps.map((step) => ({ id: step.id, status: "pending" }));
  }
  /** Returns defensive local stage snapshots without replaying interrupted operations. */
  snapshot(): readonly ProvisioningStage[] {
    return structuredClone(this.stages);
  }
  /** Returns portable safe evidence; applications retain the desired plan separately. */
  checkpoint(): ProvisioningCheckpoint {
    return {
      version: 1,
      executionId: this.executionId,
      identity: this.identity,
      stages: this.snapshot(),
    };
  }
  /** Creates a new inert attempt requiring actual identity/stage reconciliation before any operation; never resumes automatically. */
  continue(
    checkpoint: ProvisioningCheckpoint,
    verification: ProvisioningReconciliation,
  ): ProvisioningExecution {
    if (
      !checkpoint ||
      typeof checkpoint !== "object" ||
      (this.running && !this.settled) ||
      checkpoint.version !== 1 ||
      checkpoint.executionId !== this.executionId ||
      checkpoint.identity !== this.identity ||
      !Array.isArray(checkpoint.stages) ||
      checkpoint.stages.length !== this.steps.length ||
      checkpoint.stages.some(
        (stage, index) => !stage || stage.id !== this.steps[index]?.id,
      ) ||
      typeof verification?.verifyIdentity !== "function" ||
      typeof verification.reconcile !== "function"
    ) {
      throwValidationError("parameters", "format");
    }
    const execution = new ProvisioningExecution(this.steps, {
      executionId: this.executionId,
      identity: this.identity,
    });
    execution.recovery = {
      checkpoint: structuredClone(checkpoint),
      verification,
    };
    return execution;
  }
  /** Prepends explicit read-only placement/capability verification to an unstarted execution, without reserving or mutating infrastructure. */
  withPreflight(
    id: string,
    verify: (options: ReadOptions) => Promise<void>,
  ): ProvisioningExecution {
    if (this.running || typeof verify !== "function") {
      throwValidationError("parameters", "format");
    }
    return new ProvisioningExecution(
      [{ id, kind: "read", run: verify }, ...this.steps],
      { executionId: this.executionId, identity: this.identity },
    );
  }
  /** Explicitly runs only read-only leading validation stages; never marks mutations complete or reserves resources. */
  async preflight(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    for (const step of this.steps) {
      if (step.kind !== "read") {
        break;
      }
      if (options.signal?.aborted) {
        throw new ProxmoxCancellationError();
      }
      await step.run(options, {
        process: () => {
          throwValidationError("parameters", "format");
        },
        wait: async () => {
          throwValidationError("parameters", "format");
        },
      });
    }
  }
  /** Executes once; later calls share the same result/failure and never replay writes. */
  wait(options: ReadOptions = {}): Promise<readonly ProvisioningStage[]> {
    operationParameters(options, {});
    this.running ??= this.execute({ ...options }).finally(() => {
      this.settled = true;
    });
    return this.running;
  }
  /** Reconciles every checkpoint stage before native submission; no previous local status is blindly trusted. */
  private async reconcile(options: ReadOptions): Promise<void> {
    if (!this.recovery) {
      return;
    }
    const { checkpoint, verification } = this.recovery;
    if (
      !(await verification.verifyIdentity(structuredClone(checkpoint), options))
    ) {
      throw new ProxmoxError(
        "api",
        "Provisioning identity could not be verified.",
      );
    }
    const decisions: ProvisioningStage[] = [];
    for (const stage of checkpoint.stages) {
      if (options.signal?.aborted) {
        throw new ProxmoxCancellationError();
      }
      const decision = await verification.reconcile(
        structuredClone(stage),
        options,
      );
      if (decision !== "completed" && decision !== "not-submitted") {
        throw new ProxmoxError(
          "api",
          "Provisioning continuation requires reconciliation.",
          undefined,
          stage.outcomeUnknown ?? stage.status === "running",
        );
      }
      decisions.push({
        id: stage.id,
        status: decision === "completed" ? "completed" : "pending",
      });
    }
    for (const [index, stage] of decisions.entries()) {
      this.stages[index] = stage;
    }
  }
  /** Advances stages with explicit task references and numeric progress; cancellation never deletes infrastructure. */
  private async execute(
    options: ReadOptions,
  ): Promise<readonly ProvisioningStage[]> {
    if (options.signal?.aborted) {
      throw new ProxmoxCancellationError();
    }
    await this.reconcile(options);
    for (const [index, step] of this.steps.entries()) {
      if (options.signal?.aborted) {
        throw new ProxmoxCancellationError();
      }
      const stage = this.stages[index];
      if (!stage) {
        throwValidationError("parameters", "format");
      }
      if (stage.status === "completed") {
        continue;
      }
      stage.status = "running";
      stage.startedAt = Date.now();
      try {
        await step.run(options, {
          process: (pid, exitCode) => {
            if (
              !Number.isSafeInteger(pid) ||
              pid < 1 ||
              (exitCode !== undefined && !Number.isSafeInteger(exitCode))
            ) {
              throwValidationError("parameters", "format");
            }
            stage.guestPid = pid;
            if (exitCode !== undefined) {
              stage.guestExitCode = exitCode;
            }
          },
          wait: async (task) => {
            stage.task = task.toJSON();
            await task.wait({
              ...options,
              onProgress: (progress) => {
                stage.percent = progress.percent;
              },
            });
          },
        });
        stage.status = "completed";
        stage.finishedAt = Date.now();
      } catch (error) {
        stage.status = "failed";
        stage.finishedAt = Date.now();
        stage.code =
          error instanceof ProxmoxError ? error.code : "operation-failed";
        stage.outcomeUnknown =
          error instanceof ProxmoxError ? error.outcomeUnknown : true;
        if (
          stage.task &&
          error instanceof ProxmoxError &&
          [
            "cancelled",
            "timeout",
            "connection",
            "closed",
            "task-unknown",
          ].includes(error.code)
        ) {
          stage.outcomeUnknown = true;
        }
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
