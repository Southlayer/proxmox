import type { ProxmoxClient } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { validateVmid } from "../../shared/data.js";
import type { StorageContentType } from "./types.js";
import type { StorageVolumeInfo } from "./node-types.js";
import { mapBounded } from "../../shared/concurrency.js";
import { operationParameters } from "../qemu/requests.js";
import { throwValidationError } from "../../errors.js";
/** Native compute template identity, distinct from an LXC archive or ISO. */
export interface TemplateDescriptor {
  /** Native guest family. */ type: "qemu" | "lxc";
  /** Cluster-local VMID; Fleet results supply the outer cluster identity. */ vmid: number;
  /** Last observed native node, which may become stale after migration. */ node: string;
  /** Native display name when available. */ name?: string;
  /** Native template flag, not inferred from a name. */ template: true;
}
/** Explicit image discovery scope; content is a native category, not an invented image registry. */
export interface ImageCatalogOptions extends ReadOptions {
  /** Native node identity. */ node: string;
  /** Optional native storage ID. */ storage?: string;
  /** Native category: iso, vztmpl, import, images, rootdir, backup or snippets. */ content?: StorageContentType;
}
/** One storage-qualified volume observation with native units and unavailable fields retained. */
export interface ImageDescriptor {
  /** Native node where volume visibility was observed. */ node: string;
  /** Native storage ID. */ storage: string;
  /** Caller-selected native category; absent means unclassified, never guessed from suffix. */ content?: StorageContentType;
  /** Existing typed native volume metadata. */ volume: StorageVolumeInfo;
}
/** Unified read-only compute template catalog; conversion/clone remain explicit existing resource operations. */
export class TemplateCatalog {
  /** Retains the existing client without fetching anything. @internal */
  constructor(private readonly client: ProxmoxClient) {}
  /** Reads one cluster aggregate response and returns only verified native template flags. */
  async list(options: ReadOptions = {}): Promise<TemplateDescriptor[]> {
    operationParameters(options, {});
    return (await this.client.cluster.guests(options)).flatMap((resource) => {
      if (
        (resource.type !== "qemu" && resource.type !== "lxc") ||
        (resource.raw.template !== 1 && resource.raw.template !== true) ||
        resource.vmid === undefined ||
        resource.node === undefined
      ) {
        return [];
      }
      return [
        {
          type: resource.type,
          vmid: resource.vmid,
          node: resource.node,
          template: true as const,
          ...(resource.name === undefined ? {} : { name: resource.name }),
        },
      ];
    });
  }
  /** Resolves one explicitly typed template; absence is ACL-filtered absence, not guaranteed deletion. */
  async find(
    type: "qemu" | "lxc",
    vmid: number,
    options: ReadOptions = {},
  ): Promise<TemplateDescriptor | undefined> {
    validateVmid(vmid);
    if (
      (type !== "qemu" && type !== "lxc") ||
      !Number.isSafeInteger(vmid) ||
      vmid < 100
    ) {
      throwValidationError("parameters", "format");
    }
    return (await this.list(options)).find(
      (template) => template.type === type && template.vmid === vmid,
    );
  }
}
/** Unified native image/archive/ISO discovery without automatic downloads or implicit provisioning. */
export class ImageCatalog {
  /** Captures existing resource access with no file/network side effects. @internal */
  constructor(private readonly client: ProxmoxClient) {}
  /** Collects explicit node/storage content with bounded backend concurrency. */
  async list(options: ImageCatalogOptions): Promise<ImageDescriptor[]> {
    operationParameters(options, {
      node: "string",
      storage: "string",
      content: "string",
    });
    const { node, storage, content, signal } = options;
    operationParameters(
      { node, storage, content },
      {
        node: "string",
        storage: "string",
        content: [
          "images",
          "rootdir",
          "iso",
          "vztmpl",
          "backup",
          "snippets",
          "import",
        ],
      },
      false,
    );
    if (!node) {
      throwValidationError("parameters", "required");
    }
    const handle = this.client.nodes.get(node);
    const read = signal ? { signal } : {};
    const stores = storage
      ? [{ id: storage }]
      : await handle.storage.list({
          ...read,
          ...(content ? { content: [content] } : {}),
        });
    const volumes = await mapBounded(
      stores,
      async (store) =>
        (
          await handle.storage
            .get(store.id)
            .content.list({ ...read, ...(content ? { content } : {}) })
        ).map((volume) => ({
          node,
          storage: store.id,
          ...(content ? { content } : {}),
          volume,
        })),
      4,
      signal,
    );
    return volumes.flat();
  }
  /** Returns the existing native storage-content resource for explicit download/upload/import/delete operations and checksum options. */
  content(node: string, storage: string) {
    return this.client.nodes.get(node).storage.get(storage).content;
  }
}
