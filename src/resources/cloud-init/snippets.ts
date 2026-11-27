import { randomUUID } from "node:crypto";
import {
  ProxmoxError,
  ProxmoxResponseError,
  throwValidationError,
} from "../../errors.js";
import { validateSignal } from "../../core/validation.js";
import { waitForOperation } from "../../core/cancellation.js";
import { responseObject } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { vmPath, operationParameters } from "../qemu/requests.js";
import type { VmScope } from "../qemu/requests.js";
import { configControls, writeConfig } from "../qemu/config-write.js";
import { serializeNative, snippetReference } from "./native.js";
import { generatedUserData } from "./data.js";
import type {
  CloudInitConfiguration,
  CloudInitConfigureOptions,
  SnippetReferences,
} from "./types.js";

/** Verified cicustom payload families, not fabricated REST upload endpoints. */
export type SnippetKind = "user" | "network" | "meta" | "vendor";
/** Explicit application-controlled deployment request; content is sensitive and must never be logged. */
export interface SnippetWriteRequest {
  /** Proxmox node requiring access to the file. */
  node: string;
  /** Explicit destination snippets-capable storage ID. */
  storage: string;
  /** SDK-generated exclusive basename; providers must not overwrite existing files. */
  name: string;
  /** Cloud-Init document family. */
  kind: SnippetKind;
  /** Bounded document text, never implicitly parsed or executed. */
  content: string;
  /** Combined local cancellation/client close signal. */
  signal: AbortSignal;
}
/**
 * Optional application adapter, not a provider framework. Implement exclusive/atomic
 * writes with safe permissions and trusted storage roots/SSH host keys externally.
 * Never overwrite/delete unrelated files; ensure visibility on migration targets.
 */
export interface SnippetProvider {
  /** Writes one exclusive file; returns exactly storage:snippets/name. May have unknown outcome on cancellation. */
  write(request: SnippetWriteRequest): Promise<string>;
}
/** Failed explicit deployment; safe references identify completed uploads for application-owned cleanup. */
export class CloudInitDeploymentError extends ProxmoxError {
  /**
   * Omits provider messages/causes because they may echo payloads or credentials.
   * @param failure - Safe SDK failure, if any; no arbitrary native cause is retained.
   * @param references - Completed exclusive uploads; cleanup is never automatic.
   * @param stage - Last attempted stage; a failed upload may exist without a returned reference.
   */
  constructor(
    failure: unknown,
    /** Completed uploads belonging to this attempt. */ public readonly references: readonly string[],
    /** Stage with a potentially partial result. */ public readonly stage:
      "snippet" | "configure",
  ) {
    const safe = failure instanceof ProxmoxError ? failure : undefined;
    super(
      safe?.code ?? "connection",
      "Cloud-Init deployment did not complete; reconcile snippets before retrying.",
      safe?.status,
      safe?.outcomeUnknown ?? true,
    );
    this.references = Object.freeze([...references]);
  }
}
/** Validates optional provider settings without acquiring sockets or writing files. */
export function validateDeploymentOptions(
  options: CloudInitConfigureOptions,
): void {
  if (!options || typeof options !== "object" || Array.isArray(options)) {
    throwValidationError("parameters", "type");
  }
  const { provider, storage, ...controls } = options;
  operationParameters(controls, {
    digest: "string",
    allowUserDataReplacement: "boolean",
  });
  const { allowUserDataReplacement, ...request } = controls;
  configControls(request);
  if (
    provider !== undefined &&
    (!provider || typeof provider.write !== "function")
  ) {
    throwValidationError("parameters", "type");
  }
  if (
    storage !== undefined &&
    (typeof storage !== "string" || !/^[a-z][a-z0-9_-]*$/i.test(storage))
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Parses existing verified cicustom syntax; unknown/duplicate fields fail instead of dropping user configuration. */
function existingReferences(value: unknown): SnippetReferences {
  if (value === undefined || value === "") {
    return {};
  }
  if (typeof value !== "string") {
    throw new ProxmoxResponseError();
  }
  const references: SnippetReferences = {};
  for (const atom of value.split(",")) {
    const [key, reference, extra] = atom.split("=");
    if (
      (key !== "user" &&
        key !== "network" &&
        key !== "meta" &&
        key !== "vendor") ||
      extra !== undefined ||
      Object.hasOwn(references, key)
    ) {
      throw new ProxmoxResponseError();
    }
    try {
      references[key] = snippetReference(reference);
    } catch {
      throw new ProxmoxResponseError();
    }
  }
  return references;
}
/**
 * Deploys bounded documents sequentially, merges existing snippet families and posts with a digest.
 * Does not remove uploaded files on failure. Exclusive names and safe errors support reconciliation.
 */
export async function configureSnippets(
  scope: VmScope,
  config: CloudInitConfiguration,
  options: CloudInitConfigureOptions,
): Promise<ProxmoxTask | null> {
  const payloads = {
    user: generatedUserData(config),
    network: config.networkData,
    meta: config.metaData,
    vendor: config.vendorData,
  };
  const hasPayload = Object.values(payloads).some(
    (payload) => payload !== undefined,
  );
  if (hasPayload && (!options.provider || !options.storage)) {
    throwValidationError("parameters", "required");
  }
  if (
    (payloads.user !== undefined || config.native.custom?.user !== undefined) &&
    options.allowUserDataReplacement !== true
  ) {
    throwValidationError("parameters", "required");
  }
  for (const key of ["user", "network", "meta", "vendor"] as const) {
    if (
      payloads[key] !== undefined &&
      config.native.custom?.[key] !== undefined
    ) {
      throwValidationError("parameters", "format");
    }
  }
  const data = responseObject(
    await scope.raw.get(vmPath(scope, "config"), {
      ...(options.signal ? { signal: options.signal } : {}),
    }),
  );
  const references = {
    ...existingReferences(data.cicustom),
    ...config.native.custom,
  };
  if (typeof data.digest !== "string" || !/^[a-f0-9]{40}$/i.test(data.digest)) {
    throw new ProxmoxResponseError();
  }
  if (options.digest !== undefined && options.digest !== data.digest) {
    throwValidationError("parameters", "format");
  }
  const closeSignal = scope.tasks().closeSignal;
  const signal = AbortSignal.any([
    closeSignal,
    ...(options.signal ? [options.signal] : []),
  ]);
  const uploaded: string[] = [];
  let stage: "snippet" | "configure" = "snippet";
  try {
    for (const kind of ["user", "network", "meta", "vendor"] as const) {
      const content = payloads[kind];
      if (content === undefined) {
        continue;
      }
      const name = `pvekit-${scope.vmid}-${randomUUID()}-${kind}.yaml`;
      const provider = options.provider;
      const storage = options.storage;
      if (!provider || !storage) {
        throwValidationError("parameters", "required");
      }
      if (signal.aborted) {
        await waitForOperation(Promise.resolve(), options.signal, closeSignal);
      }
      const operation = Promise.resolve().then(() => {
        if (signal.aborted) {
          return waitForOperation(
            Promise.resolve(""),
            options.signal,
            closeSignal,
          );
        }
        return provider.write({
          node: scope.node,
          storage,
          name,
          kind,
          content,
          signal,
        });
      });
      const result = await waitForOperation(
        operation,
        options.signal,
        closeSignal,
        true,
      );
      if (snippetReference(result) !== `${storage}:snippets/${name}`) {
        throw new ProxmoxResponseError(true);
      }
      uploaded.push(result);
      references[kind] = result;
    }
    stage = "configure";
    return await writeConfig(
      scope,
      serializeNative({ ...config.native, custom: references }),
      { digest: data.digest, signal },
    );
  } catch (error) {
    throw new CloudInitDeploymentError(error, uploaded, stage);
  }
}
