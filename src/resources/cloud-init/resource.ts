import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { isRecord } from "../../core/validation.js";
import { copyConfiguration } from "./data.js";
import {
  configureSnippets,
  validateDeploymentOptions,
  hasOwnedNativeChanges,
} from "./snippets.js";
import {
  responseArray,
  responseObject,
  textField,
  optionalText,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { operationParameters, vmPath } from "../qemu/requests.js";
import type { VmScope } from "../qemu/requests.js";
import {
  writeConfig,
  vacantSlotOptions,
  configControls,
} from "../qemu/config-write.js";
import { validateDeviceKey } from "../qemu/configuration.js";
import type { DiskId } from "../qemu/device-types.js";
import type { ConfigUpdateOptions } from "../qemu/types.js";
import { serializeNative, objectKeys } from "./native.js";
import type {
  NativeCloudInitConfig,
  CloudInitConfiguration,
  CloudInitReadConfiguration,
  CloudInitConfigureOptions,
} from "./types.js";

/** Native image comparison entry; absence of value/pending is preserved. */
export interface CloudInitPendingChange {
  /** Native Cloud-Init field name. */
  key: string;
  /** Value used for the current image; native representation can vary. */
  value?: unknown;
  /** Pending value for next image generation. */
  pending?: unknown;
  /** Native pending deletion marker when present, zero or one. */
  delete?: number | undefined;
}
/** Parses one comparison entry without converting absent/zero values to defaults. */
function parsePending(value: unknown): CloudInitPendingChange {
  const data = responseObject(value);
  const deletion = data.delete;
  if (deletion !== undefined && deletion !== 0 && deletion !== 1) {
    throw new ProxmoxResponseError();
  }
  return {
    key: textField(data, "key"),
    value: data.value,
    pending: data.pending,
    delete: deletion,
  };
}
/** Inert native Cloud-Init resource. Configuration acceptance does not prove guest initialization. */
export class CloudInit {
  /** Shares VM transport, configuration digest and task lifecycle; performs no I/O.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(private readonly scope: VmScope) {}
  /**
   * Applies decoded native settings without regenerating, booting or restarting a VM.
   * @param config - Native settings; existing user snippets require explicit replacement acknowledgement.
   * @param options - Digest/local cancellation and explicit user-data replacement consent.
   * @returns null for synchronous native completion, otherwise a shared configuration task.
   * @throws {ProxmoxError} For validation, privileges, digest conflicts or unknown write outcome.
   */
  configure(
    config: NativeCloudInitConfig | CloudInitConfiguration,
    options: CloudInitConfigureOptions = {},
  ): Promise<ProxmoxTask | null> {
    // Both alternatives are validated at the native/document boundary after shape selection.
    let snapshot: CloudInitConfiguration;
    if (isRecord(config) && Object.hasOwn(config, "native")) {
      snapshot = copyConfiguration({
        ...config,
        native: config.native as NativeCloudInitConfig,
      });
    } else {
      snapshot = copyConfiguration({ native: config as NativeCloudInitConfig });
    }
    validateDeploymentOptions(options);
    if (
      (snapshot.native.custom?.user !== undefined ||
        snapshot.userData !== undefined ||
        snapshot.cloudConfig !== undefined ||
        snapshot.commands !== undefined) &&
      options.allowUserDataReplacement !== true
    ) {
      throwValidationError("parameters", "required");
    }
    if (
      snapshot.native.custom !== undefined ||
      hasOwnedNativeChanges(snapshot) ||
      options.replaceCustom !== undefined ||
      snapshot.cloudConfig !== undefined ||
      snapshot.commands !== undefined ||
      snapshot.userData !== undefined ||
      snapshot.networkData !== undefined ||
      snapshot.metaData !== undefined ||
      snapshot.vendorData !== undefined
    ) {
      return configureSnippets(this.scope, snapshot, { ...options });
    }
    const {
      allowUserDataReplacement,
      provider,
      storage,
      replaceCustom,
      ...controls
    } = options;
    return writeConfig(this.scope, serializeNative(snapshot.native), controls);
  }
  /** Reads active native Cloud-Init fields and digest; password values may be masked by Proxmox. */
  async getConfig(
    options: ReadOptions = {},
  ): Promise<CloudInitReadConfiguration> {
    operationParameters(options, {});
    const data = responseObject(
      await this.scope.raw.get(vmPath(this.scope, "config"), {
        ...options,
        parameters: { current: true },
      }),
    );
    const raw: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      if (
        /^(?:ciuser|cipassword|citype|ciupgrade|cicustom|nameserver|searchdomain|sshkeys|ipconfig\d+)$/.test(
          key,
        )
      ) {
        raw[key] = value;
      }
    }
    return { raw, digest: optionalText(data, "digest") };
  }
  /** Compares generated image values with pending Cloud-Init values; requires VM.Audit. */
  async pending(options: ReadOptions = {}): Promise<CloudInitPendingChange[]> {
    operationParameters(options, {});
    return responseArray(
      await this.scope.raw.get(vmPath(this.scope, "cloudinit"), options),
      parsePending,
    );
  }
  /**
   * Dumps automatically generated user/network/meta text, not the content of a custom snippet.
   * Password masking depends on VM.Config.Cloudinit; metadata may be denied when a password is set.
   */
  async dump(
    type: "user" | "network" | "meta",
    options: ReadOptions = {},
  ): Promise<string> {
    const parameters = operationParameters(
      { type },
      { type: ["user", "network", "meta"] },
    );
    if (type === undefined) {
      throwValidationError("parameters", "required");
    }
    operationParameters(options, {});
    const result = await this.scope.raw.get(
      vmPath(this.scope, "cloudinit", "dump"),
      { ...options, parameters },
    );
    if (typeof result !== "string") {
      throw new ProxmoxResponseError();
    }
    return result;
  }
  /**
   * Regenerates the image synchronously; requires VM.Config.Cloudinit. Returns no UPID.
   * Does not re-run Cloud-Init in an initialized guest or prove guest success.
   */
  async regenerate(options: ReadOptions = {}): Promise<void> {
    operationParameters(options, {});
    const result = await this.scope.raw.put(
      vmPath(this.scope, "cloudinit"),
      options,
    );
    if (result !== null) {
      throw new ProxmoxResponseError(true);
    }
  }
  /** Allocates/attaches a Cloud-Init drive only to a vacant slot, guarded by the native digest. */
  async attachDrive(
    slot: DiskId,
    storage: string,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    validateDeviceKey(slot);
    if (typeof storage !== "string" || !/^[a-z][a-z0-9_-]*$/i.test(storage)) {
      throwValidationError("parameters", "format");
    }
    const guarded = await vacantSlotOptions(this.scope, slot, options);
    return writeConfig(
      this.scope,
      { [slot]: `${storage}:cloudinit,media=cdrom` },
      guarded,
    );
  }
  /** Verifies and detaches a Cloud-Init slot using a digest; rejects unrelated disks and never force-deletes volumes. */
  async detachDrive(
    slot: DiskId,
    options: ConfigUpdateOptions = {},
  ): Promise<ProxmoxTask | null> {
    validateDeviceKey(slot);
    configControls(options);
    const controls = { ...options };
    const data = responseObject(
      await this.scope.raw.get(vmPath(this.scope, "config"), {
        ...(controls.signal ? { signal: controls.signal } : {}),
      }),
    );
    const drive = data[slot];
    if (
      typeof drive !== "string" ||
      !/[:/](?:vm-\d+-)?cloudinit(?:\.(?:raw|qcow2|vmdk))?(?:,|$)/.test(drive)
    ) {
      throwValidationError("parameters", "format");
    }
    if (
      typeof data.digest !== "string" ||
      !/^[a-f0-9]{40}$/i.test(data.digest)
    ) {
      throw new ProxmoxResponseError();
    }
    return writeConfig(
      this.scope,
      { delete: slot },
      { ...controls, digest: controls.digest ?? data.digest },
    );
  }
}
