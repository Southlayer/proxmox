import {
  responseObject,
  textField,
  numberField,
  optionalText,
  optionalBoolean,
} from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";
import { storagePath, volumeIdentifier } from "./requests.js";
import type { StorageScope } from "./requests.js";
import type {
  VolumeAttributes,
  VolumeAttributeUpdate,
  VolumeDeleteOptions,
} from "./node-types.js";

/** One native volume. No automatic detach, cleanup, copy or guest disk operations are performed. */
export class StorageVolume {
  /** Validates the qualified ID without accessing storage or the SDK host filesystem.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly scope: StorageScope,
    /** Fully qualified native volume ID. */ public readonly id: string,
  ) {
    volumeIdentifier(id, scope.storage);
  }
  /** Reads full volume attributes; backing paths are remote metadata only. */
  async info(options: ReadOptions = {}): Promise<VolumeAttributes> {
    operationParameters(options, {});
    const data = responseObject(
      await this.scope.raw.get(
        storagePath(this.scope, "content", this.id),
        options,
      ),
    );
    return {
      path: textField(data, "path"),
      sizeBytes: numberField(data, "size"),
      usedBytes: numberField(data, "used"),
      format: textField(data, "format"),
      notes: optionalText(data, "notes"),
      protected: optionalBoolean(data, "protected"),
      raw: { ...data },
    };
  }
  /** Explicitly updates notes/protection; backend support and access checks remain native.
   * @throws {ProxmoxResponseError} A malformed acknowledgement leaves the write outcome unknown.
   */
  async update(
    config: VolumeAttributeUpdate,
    options: ReadOptions = {},
  ): Promise<void> {
    operationParameters(options, {});
    const parameters = operationParameters(
      config,
      { notes: "string", protected: "boolean" },
      false,
    );
    if (Object.keys(parameters).length === 0) {
      throwValidationError("parameters", "required");
    }
    const value = await this.scope.raw.put(
      storagePath(this.scope, "content", this.id),
      { parameters, ...(options.signal ? { signal: options.signal } : {}) },
    );
    if (value !== null) {
      throw new ProxmoxResponseError(true);
    }
  }
  /** Irreversibly deletes this explicit volume after native protection/access checks.
   * @param options - destroy:true is mandatory; delay is optional native waiting in seconds.
   * @returns Existing task handle, or null when the server confirms synchronous completion.
   * @throws {ProxmoxError} Never retried; local cancellation does not undo deletion.
   */
  async delete(options: VolumeDeleteOptions): Promise<ProxmoxTask | null> {
    const parameters = operationParameters(options, {
      destroy: "boolean",
      delay: "integer",
    });
    if (parameters.destroy !== true) {
      throwValidationError("parameters", "required");
    }
    delete parameters.destroy;
    if (
      options.delay !== undefined &&
      (options.delay < 1 || options.delay > 30)
    ) {
      throwValidationError("parameters", "range");
    }
    const value = await this.scope.raw.delete(
      storagePath(this.scope, "content", this.id),
      { parameters, ...(options.signal ? { signal: options.signal } : {}) },
    );
    if (value === null) {
      return null;
    }
    return taskResponse(this.scope, value);
  }
}
