import type { VirtualMachine } from "../qemu/virtual-machine.js";
import type { GuestExecutionResult } from "../guest-agent/execution.js";
import { ProxmoxGuestProcessError } from "../guest-agent/process.js";
import { validateGuestWaitOptions } from "../guest-agent/polling.js";
import { throwValidationError } from "../../errors.js";
import { ProvisioningExecution } from "./execution.js";
/** Application-supplied explicit guest command; never interpreted or downloaded by the host SDK. */
export interface GuestInstallationCommand {
  /** Unique installation stage ID. */ id: string;
  /** Literal guest executable path/name. */ executable: string;
  /** Literal argv, without SDK shell interpolation. */ args?: readonly string[];
  /** Overall guest exec deadline milliseconds, including submission. */ timeoutMs?: number;
}
/** Application-owned recipe, not an installer catalog. */
export interface GuestInstallationRecipe {
  /** Stable application recipe identity. */ id: string;
  /** Required native OS ID, failing closed when unavailable. */ os?: {
    /** Native OS identifier. */ id: string;
    /** Optional exact native version ID. */ versionId?: string;
  };
  /** Explicit finite installation commands. */ commands: readonly GuestInstallationCommand[];
}
/** Explicit sensitive-output handling separate from safe stage checkpoints. */
export interface GuestInstallationOptions {
  /** Receives native output only through explicit application callback; never logged or persisted automatically. */ onResult?: (
    stage: string,
    result: GuestExecutionResult,
  ) => void | Promise<void>;
  /** Optional retained run identity for independently verified continuation. */ executionId?: string;
}
/** Builds native guest-agent stages without starting the VM, downloading scripts or granting permissions. */
export function provisionGuestSoftware(
  vm: VirtualMachine,
  recipe: GuestInstallationRecipe,
  options: GuestInstallationOptions = {},
): ProvisioningExecution {
  if (
    !recipe ||
    typeof recipe.id !== "string" ||
    !recipe.id ||
    !Array.isArray(recipe.commands) ||
    !recipe.commands.length ||
    recipe.commands.length > 100 ||
    recipe.commands.some(
      (command) => !command || typeof command !== "object",
    ) ||
    new Set(recipe.commands.map((command) => command.id)).size !==
      recipe.commands.length ||
    (options.onResult !== undefined && typeof options.onResult !== "function")
  ) {
    throwValidationError("parameters", "format");
  }
  for (const command of recipe.commands) {
    if (command.args !== undefined && !Array.isArray(command.args)) {
      throwValidationError("parameters", "type");
    }
    const argv = [command.executable, ...(command.args ?? [])];
    if (
      typeof command.id !== "string" ||
      !command.id ||
      typeof command.executable !== "string" ||
      !command.executable ||
      (command.args !== undefined && !Array.isArray(command.args)) ||
      argv.length > 1024 ||
      argv.some(
        (value) =>
          typeof value !== "string" ||
          value.includes("\0") ||
          !value.isWellFormed(),
      ) ||
      argv.reduce((bytes, value) => bytes + Buffer.byteLength(value), 0) >
        16 * 1024
    ) {
      throwValidationError("parameters", "format");
    }
    validateGuestWaitOptions(
      command.timeoutMs === undefined ? {} : { timeoutMs: command.timeoutMs },
    );
  }
  const snapshot = structuredClone(recipe);
  const onResult = options.onResult;
  return new ProvisioningExecution(
    [
      {
        id: "observe-os",
        kind: "read",
        run: async (read) => {
          const os = await vm.agent.osInfo(read);
          if (
            snapshot.os &&
            (os.id !== snapshot.os.id ||
              (snapshot.os.versionId !== undefined &&
                os.versionId !== snapshot.os.versionId))
          ) {
            throwValidationError("parameters", "format");
          }
        },
      },
      ...snapshot.commands.map((command) => ({
        id: command.id,
        run: async (
          read: import("../../shared/data.js").ReadOptions,
          context: import("./execution.js").ProvisioningContext,
        ) => {
          let pid: number | undefined;
          try {
            const result = await vm.agent.exec(
              command.executable,
              command.args ?? [],
              {
                ...read,
                ...(command.timeoutMs === undefined
                  ? {}
                  : { timeoutMs: command.timeoutMs }),
              },
            );
            pid = result.pid;
            context.process(result.pid, result.exitCode);
            if (onResult) {
              await onResult(command.id, result);
            }
            if (result.exitCode !== 0 || result.signal !== undefined) {
              throw new ProxmoxGuestProcessError(
                result.exitCode,
                result.signal,
              );
            }
          } catch (error) {
            if (
              error &&
              typeof error === "object" &&
              "pid" in error &&
              typeof error.pid === "number"
            ) {
              context.process(error.pid);
            }
            throw error;
          } finally {
            if (pid !== undefined) {
              vm.agent.fromPID(pid).release();
            }
          }
        },
      })),
    ],
    {
      identity: JSON.stringify(["guest-software", vm.node, vm.vmid, recipe.id]),
      ...(options.executionId ? { executionId: options.executionId } : {}),
    },
  );
}
