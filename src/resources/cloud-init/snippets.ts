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
  /**
   * Writes one exclusive file without logging content or overwriting shared files.
   * @param request - Explicit storage/node context, sensitive content and shutdown-aware signal.
   * @returns Exactly storage:snippets/name, only after the exclusive write completes.
   * @throws Provider-specific failures are sanitized by the SDK; partial writes can have unknown outcome.
   */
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
      stage === "snippet" || (safe?.outcomeUnknown ?? true),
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
  const { provider, storage, replaceCustom, ...controls } = options;
  if (
    replaceCustom !== undefined &&
    (!Array.isArray(replaceCustom) ||
      Array.from(replaceCustom).some(
        (kind) => !["user", "network", "meta", "vendor"].includes(kind),
      ))
  ) {
    throwValidationError("parameters", "format");
  }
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
/** Bounded document families; undefined means preserve the existing family. */
type SnippetPayloads = Readonly<Record<SnippetKind, string | undefined>>;
/** Detects native settings whose effect can be masked by existing replacement snippets. */
export function hasOwnedNativeChanges(config: CloudInitConfiguration): boolean {
  return [
    "username",
    "password",
    "sshKeys",
    "upgrade",
    "networks",
    "dns",
    "searchDomains",
  ].some(
    (key) => config.native[key as keyof typeof config.native] !== undefined,
  );
}
/** Applies explicit replacement and rejects native changes masked by unchanged custom data. */
function ownedReferences(
  existing: SnippetReferences,
  config: CloudInitConfiguration,
  options: CloudInitConfigureOptions,
  payloads: SnippetPayloads,
): SnippetReferences {
  const references = { ...existing, ...config.native.custom };
  for (const kind of options.replaceCustom ?? []) {
    if (
      payloads[kind] !== undefined ||
      config.native.custom?.[kind] !== undefined
    ) {
      throwValidationError("parameters", "format");
    }
    delete references[kind];
  }
  const native = config.native;
  const userChanges = [
    native.username,
    native.password,
    native.sshKeys,
    native.upgrade,
  ].some((value) => value !== undefined);
  const networkChanges = [
    native.networks,
    native.dns,
    native.searchDomains,
  ].some((value) => value !== undefined);
  if (
    references.user !== undefined &&
    userChanges &&
    payloads.user === undefined &&
    native.custom?.user === undefined
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    references.network !== undefined &&
    networkChanges &&
    payloads.network === undefined &&
    native.custom?.network === undefined
  ) {
    throwValidationError("parameters", "format");
  }
  return references;
}
/** Validates deployment ownership before any network or provider write. */
function validatePayloads(
  payloads: SnippetPayloads,
  config: CloudInitConfiguration,
  options: CloudInitConfigureOptions,
): void {
  const hasPayload = Object.values(payloads).some(
    (payload) => payload !== undefined,
  );
  if (hasPayload && !options.provider) {
    throwValidationError("snippetProvider", "required");
  }
  if (hasPayload && !options.storage) {
    throwValidationError("snippetStorage", "required");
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
}
/** Reads current desired reference ownership and requires a digest before uploading. */
async function referenceState(
  scope: VmScope,
  options: CloudInitConfigureOptions,
): Promise<{
  /** Previously configured families, retained unless explicitly replaced. */
  references: SnippetReferences;
  /** Verified native digest used for the subsequent write. */
  digest: string;
}> {
  const data = responseObject(
    await scope.raw.get(vmPath(scope, "config"), {
      ...(options.signal ? { signal: options.signal } : {}),
    }),
  );
  if (typeof data.digest !== "string" || !/^[a-f0-9]{40}$/i.test(data.digest)) {
    throw new ProxmoxResponseError();
  }
  if (options.digest !== undefined && options.digest !== data.digest) {
    throwValidationError("parameters", "format");
  }
  return { references: existingReferences(data.cicustom), digest: data.digest };
}
/** Performs one exclusive provider write, preserving cancellation and rejecting changed storage/name ownership. */
async function uploadSnippet(
  scope: VmScope,
  kind: SnippetKind,
  content: string,
  options: CloudInitConfigureOptions,
  signal: AbortSignal,
  closeSignal: AbortSignal,
): Promise<string> {
  const provider = options.provider;
  const storage = options.storage;
  if (!provider || !storage) {
    throwValidationError("snippetProvider", "required");
  }
  if (signal.aborted) {
    await waitForOperation(Promise.resolve(), options.signal, closeSignal);
  }
  const name = `pvekit-${scope.vmid}-${randomUUID()}-${kind}.yaml`;
  const operation = Promise.resolve(
    provider.write({ node: scope.node, storage, name, kind, content, signal }),
  );
  const result = await waitForOperation(
    operation,
    options.signal,
    closeSignal,
    true,
  );
  if (snippetReference(result) !== `${storage}:snippets/${name}`) {
    throw new ProxmoxResponseError(true);
  }
  return result;
}
/**
 * Deploys documents sequentially, preserving unrelated families and digest guards.
 * Uploaded files are never automatically removed; safe references permit reconciliation.
 */
export async function configureSnippets(
  scope: VmScope,
  config: CloudInitConfiguration,
  options: CloudInitConfigureOptions,
): Promise<ProxmoxTask | null> {
  const payloads: SnippetPayloads = {
    user: generatedUserData(config),
    network: config.networkData,
    meta: config.metaData,
    vendor: config.vendorData,
  };
  validatePayloads(payloads, config, options);
  const current = await referenceState(scope, options);
  const references = ownedReferences(
    current.references,
    config,
    options,
    payloads,
  );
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
      const reference = await uploadSnippet(
        scope,
        kind,
        content,
        options,
        signal,
        closeSignal,
      );
      uploaded.push(reference);
      references[kind] = reference;
    }
    stage = "configure";
    const native = { ...config.native };
    if (Object.keys(references).length > 0) {
      native.custom = references;
    } else {
      delete native.custom;
    }
    const parameters = { ...serializeNative(native) };
    if (
      Object.keys(current.references).length > 0 &&
      Object.keys(references).length === 0
    ) {
      parameters.delete = "cicustom";
    }
    return await writeConfig(scope, parameters, {
      digest: current.digest,
      signal,
    });
  } catch (error) {
    throw new CloudInitDeploymentError(error, uploaded, stage);
  }
}
