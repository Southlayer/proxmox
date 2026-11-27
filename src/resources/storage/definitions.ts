import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseObject,
  responseArray,
  textField,
  optionalText,
} from "../../shared/data.js";
import { operationParameters } from "../qemu/requests.js";
import { ProxmoxResponseError } from "../../errors.js";
import type {
  StorageConfiguration,
  StorageUpdate,
  StorageDefinitionInfo,
  StorageWriteOptions,
} from "./types.js";
import {
  storageIdentifier,
  storageParameters,
  storageWriteParameters,
} from "./validation.js";

/** Validates native storage identity and retains backend fields without inventing defaults. */
export function parseStorageDefinition(value: unknown): StorageDefinitionInfo {
  const data = responseObject(value);
  return {
    id: textField(data, "storage"),
    type: textField(data, "type"),
    digest: optionalText(data, "digest"),
    raw: { ...data },
  };
}
/** Accepts old null mutation responses and new native generated configuration, which may contain secrets. */
function mutationResponse(value: unknown): StorageDefinitionInfo | null {
  if (value === null) {
    return null;
  }
  try {
    return parseStorageDefinition(value);
  } catch {
    throw new ProxmoxResponseError(true);
  }
}
/** Cluster-wide definitions, distinct from node capacity and stored content. */
export class StorageDefinitions {
  /** Shares authenticated native access without fetching storage state. */
  constructor(private readonly raw: RawApi) {}
  /** Lists ACL-filtered definitions; requires Datastore.Audit or AllocateSpace for each result. */
  async list(
    options: ReadOptions & {
      /** Optional native backend filter. */ type?: string;
    } = {},
  ): Promise<StorageDefinitionInfo[]> {
    const parameters = operationParameters(options, { type: "string" });
    return responseArray(
      await this.raw.get(["storage"], {
        parameters,
        ...(options.signal ? { signal: options.signal } : {}),
      }),
      parseStorageDefinition,
    );
  }
  /** Creates an inert definition handle; does not activate or mount a backend. */
  get(id: string): StorageDefinition {
    return new StorageDefinition(this.raw, storageIdentifier(id));
  }
  /** Explicitly registers storage. Native plugin hooks may mount/activate it and create directories or credentials.
   * @returns Native generated configuration (potentially sensitive), or null on older servers.
   * @throws {ProxmoxError} No retries; failed activation can leave a definition registered.
   */
  async create(
    config: StorageConfiguration,
    options: ReadOptions = {},
  ): Promise<StorageDefinitionInfo | null> {
    operationParameters(options, {});
    const parameters = storageParameters(config, true);
    return mutationResponse(
      await this.raw.post(["storage"], {
        parameters,
        ...(options.signal ? { signal: options.signal } : {}),
      }),
    );
  }
}
/** A cluster storage definition; deleting it is different from deleting its volumes. */
export class StorageDefinition {
  /** Validates identity locally, without connecting or mounting storage. */
  constructor(
    private readonly raw: RawApi,
    /** Native storage ID. */ public readonly id: string,
  ) {
    storageIdentifier(id);
  }
  /** Reads native backend settings and digest; requires Datastore.Allocate. Raw data can be sensitive. */
  async config(options: ReadOptions = {}): Promise<StorageDefinitionInfo> {
    operationParameters(options, {});
    return parseStorageDefinition(
      await this.raw.get(["storage", this.id], options),
    );
  }
  /** Explicitly updates mutable native settings; use disable to enable/disable, never a hidden mount operation.
   * @param config - Backend discriminator is used for validation and is not sent on update.
   * @param options - Optional digest and explicit native property removals.
   * @returns Native generated configuration or null; does not assert backend health.
   */
  async update(
    config: StorageUpdate,
    options: StorageWriteOptions = {},
  ): Promise<StorageDefinitionInfo | null> {
    const parameters = {
      ...storageParameters(config, false),
      ...storageWriteParameters(options),
    };
    return mutationResponse(
      await this.raw.put(["storage", this.id], {
        parameters,
        ...(options.signal
          ? { ...(options.signal ? { signal: options.signal } : {}) }
          : {}),
      }),
    );
  }
  /** Explicitly unregisters storage and its ACLs through native plugin hooks; never deletes individual volumes.
   * @param options - Optional native digest and local cancellation; removals are not accepted.
   * @throws {ProxmoxError} Native reference checks can reject deletion; submitted writes are never retried.
   */
  async delete(options: StorageWriteOptions = {}): Promise<void> {
    const parameters = storageWriteParameters(options, false);
    const value = await this.raw.delete(["storage", this.id], {
      parameters,
      ...(options.signal
        ? { ...(options.signal ? { signal: options.signal } : {}) }
        : {}),
    });
    if (value !== null) {
      throw new ProxmoxResponseError(true);
    }
  }
}
