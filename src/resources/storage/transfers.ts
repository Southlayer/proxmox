import type { StorageScope } from "./requests.js";
import { storagePath, allocationFilename } from "./requests.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import { responseArray, responseObject } from "../../shared/data.js";
import type { ReadOptions } from "../../shared/data.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { StorageDownload, StorageTemplate } from "./transfer-types.js";
import {
  checksumParameters,
  downloadUrl,
  validateTransferFilename,
} from "./transfer-validation.js";

/** Requests a native node-side download, preserving TLS certificate verification and returning its task. */
export async function downloadStorageContent(
  scope: StorageScope,
  config: StorageDownload,
  options: ReadOptions,
): Promise<ProxmoxTask> {
  operationParameters(options, {});
  const parameters = operationParameters(
    config,
    {
      url: "string",
      filename: "string",
      content: ["iso", "vztmpl", "import"],
      compression: ["gz", "lzo", "zst", "bz2"],
      checksum: "string",
      checksumAlgorithm: [
        "md5",
        "sha1",
        "sha224",
        "sha256",
        "sha384",
        "sha512",
      ],
    },
    false,
  );
  downloadUrl(config.url);
  validateTransferFilename(config.filename, config.content);
  const checksums = checksumParameters({
    checksum: config.checksum,
    checksumAlgorithm: config.checksumAlgorithm,
  });
  delete parameters.checksumAlgorithm;
  delete parameters.checksum;
  // The remote download is a privileged server-side fetch, not an SDK host fetch.
  return taskResponse(
    scope,
    await scope.raw.post(storagePath(scope, "download-url"), {
      parameters: { ...parameters, ...checksums, "verify-certificates": true },
      ...options,
    }),
  );
}
/** Lists the node's native appliance catalogue without inventing fields absent from its open schema. */
export async function listStorageTemplates(
  scope: StorageScope,
  options: ReadOptions,
): Promise<StorageTemplate[]> {
  operationParameters(options, {});
  return responseArray(
    await scope.raw.get(["nodes", scope.node, "aplinfo"], options),
    (value) => ({ raw: { ...responseObject(value) } }),
  );
}
/** Explicitly downloads one native catalogue template to the selected storage; returns a native task. */
export async function downloadStorageTemplate(
  scope: StorageScope,
  template: string,
  options: ReadOptions,
): Promise<ProxmoxTask> {
  operationParameters(options, {});
  allocationFilename(template);
  return taskResponse(
    scope,
    await scope.raw.post(["nodes", scope.node, "aplinfo"], {
      parameters: { storage: scope.storage, template },
      ...options,
    }),
  );
}
