import { createHash } from "node:crypto";
import { throwValidationError } from "../../errors.js";
import { boundedText, objectKeys } from "./native.js";
import type { CloudConfigDocument } from "./data.js";

/** Guest-only script environment; values are passed as literal argv, never host shell interpolation. */
export interface ScriptOptions {
  /** Explicit string values passed through env in the guest. Never automatically logged. */
  env?: Readonly<Record<string, string>>;
}
/** Guest file content and permissions; directory paths and reserved SDK paths are rejected. */
export interface CloudInitFileOptions {
  /** Exact UTF-8 content, encoded as base64 in generated write_files. */
  content: string;
  /** Four octal digits, default 0644. Executability is explicit. */
  permissions?: string;
}
/** Validates a guest absolute path without traversal/NUL; does not touch the SDK filesystem. */
function guestPath(path: string): void {
  if (
    typeof path !== "string" ||
    !path.startsWith("/") ||
    path.endsWith("/") ||
    path.split("/").some((segment) => segment === ".." || segment === ".") ||
    /[\0\r\n]/.test(path) ||
    path.startsWith("/var/lib/pvekit/")
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Creates a safe generated write_files entry; content is never parsed or executed locally. */
export function fileDirective(
  path: string,
  options: CloudInitFileOptions,
): CloudConfigDocument {
  guestPath(path);
  objectKeys(options, ["content", "permissions"]);
  const content = boundedText(options.content);
  const permissions = options.permissions ?? "0644";
  if (typeof permissions !== "string" || !/^0[0-7]{3}$/.test(permissions)) {
    throwValidationError("parameters", "format");
  }
  return {
    write_files: [
      {
        path,
        content: Buffer.from(content).toString("base64"),
        encoding: "b64",
        permissions,
      },
    ],
  };
}
/** Validates argv; single-string shell commands are not split or evaluated implicitly. */
export function commandArguments(
  command: string,
  args: readonly string[],
): string[] {
  if (
    typeof command !== "string" ||
    command.length === 0 ||
    /[\s\0]/.test(command) ||
    args.some((value) => typeof value !== "string" || value.includes("\0"))
  ) {
    throwValidationError("parameters", "format");
  }
  const argv = [command, ...args];
  boundedText(JSON.stringify(argv));
  return argv;
}
/** Produces one executable guest script and its literal argv invocation. Shebang/line endings are retained. */
export function scriptDirective(
  content: string,
  options: ScriptOptions = {},
): {
  /** Generated file directive. */ data: CloudConfigDocument;
  /** Literal guest invocation. */ command: string[];
} {
  boundedText(content);
  if (!/^#!\/[^\r\n]+\r?\n/.test(content)) {
    throwValidationError("parameters", "format");
  }
  objectKeys(options, ["env"]);
  const env: string[] = [];
  if (options.env !== undefined) {
    if (
      options.env === null ||
      typeof options.env !== "object" ||
      Array.isArray(options.env)
    ) {
      throwValidationError("parameters", "type");
    }
    for (const [key, value] of Object.entries(options.env)) {
      if (
        !/^[a-z_][a-z0-9_]*$/i.test(key) ||
        typeof value !== "string" ||
        value.includes("\0")
      ) {
        throwValidationError("parameters", "format");
      }
      env.push(`${key}=${value}`);
    }
  }
  const path = `/var/lib/pvekit/script-${createHash("sha256").update(content).digest("hex")}.sh`;
  return {
    data: {
      write_files: [
        {
          path,
          content: Buffer.from(content).toString("base64"),
          encoding: "b64",
          permissions: "0700",
        },
      ],
    },
    command: ["/usr/bin/env", ...env, path],
  };
}
/** Quotes one literal POSIX argv value for an SDK-generated guest runner, never an SDK-host shell. */
function shellArgument(value: string): string {
  return `'${value.replaceAll("'", "'\\''")}'`;
}
/** Runs generated commands/scripts in order with fail-fast shell semantics; no aggregate guest success is inferred. */
export function commandDirectives(
  commands: readonly (readonly string[])[],
): CloudConfigDocument {
  let runner = "#!/bin/sh\nset -eu\n";
  for (const command of commands) {
    const [executable, ...args] = command;
    commandArguments(executable ?? "", args);
    runner += `${command.map(shellArgument).join(" ")}\n`;
  }
  const path = "/var/lib/pvekit/cloud-init-runner.sh";
  return {
    write_files: [
      {
        path,
        content: Buffer.from(boundedText(runner)).toString("base64"),
        encoding: "b64",
        permissions: "0700",
      },
    ],
    runcmd: [["/bin/sh", path]],
  };
}
