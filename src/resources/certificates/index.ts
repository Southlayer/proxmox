/** Explicit certificate and ACME administration. @module @southlayer/proxmox/certificates */
import type { RawApi } from "../../core/client.js";
import type { Tasks } from "../../tasks/collection.js";
import type { ProxmoxTask } from "../../tasks/task.js";
import type { ReadOptions } from "../../shared/data.js";
import {
  responseObject,
  responseArray,
  optionalText,
  optionalNumber,
  validateNodeName,
} from "../../shared/data.js";
import { operationParameters, taskResponse } from "../qemu/requests.js";
import { ProxmoxResponseError, throwValidationError } from "../../errors.js";

/** Native certificate metadata; validity timestamps do not prove a trusted chain. */
export interface CertificateInfo {
  /** Native certificate filename. */ filename?: string | undefined;
  /** Subject distinguished name. */ subject?: string | undefined;
  /** Issuer distinguished name. */ issuer?: string | undefined;
  /** SHA-256 fingerprint; observation only, never automatically trusted. */ fingerprint?:
    string | undefined;
  /** notBefore Unix seconds. */ notBefore?: number | undefined;
  /** notAfter Unix seconds. */ notAfter?: number | undefined;
  /** Native PEM certificate, when returned. */ pem?: string | undefined;
  /** Additional native metadata including SAN/public-key information. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Validates metadata without interpreting server certificates as trusted roots. */
function parseCertificate(value: unknown): CertificateInfo {
  const data = responseObject(value);
  return {
    filename: optionalText(data, "filename"),
    subject: optionalText(data, "subject"),
    issuer: optionalText(data, "issuer"),
    fingerprint: optionalText(data, "fingerprint"),
    notBefore: optionalNumber(data, "notbefore"),
    notAfter: optionalNumber(data, "notafter"),
    pem: optionalText(data, "pem"),
    raw: structuredClone(data),
  };
}
/** Native custom chain/key installation; never silently restarts management. */
export interface CertificateInstall {
  /** PEM chain, leaf first; upstream validates key matching and chain syntax. */ certificates: string;
  /** Optional sensitive PEM private key; never logged or persisted by the SDK. */ key?: string;
  /** Explicitly overwrite an existing custom/ACME certificate. */ force?: boolean;
  /** Explicitly restart pveproxy; can interrupt management connectivity. */ restart?: boolean;
}
/** Native cluster ACME account registration inputs. */
export interface ACMEAccountConfig {
  /** Native contact list, e.g. an email address. */ contact: string;
  /** Explicit ToS URL indicates agreement; SDK never accepts terms automatically. */ tos_url?: string;
  /** Explicit CA directory URL; node-side network destination is trusted deployment configuration. */ directory?: string;
  /** External account binding identity. */ "eab-kid"?: string;
  /** Sensitive external account binding key. */ "eab-hmac-key"?: string;
}
/** Node certificate administration; privileges and connectivity impact remain explicit. */
export class Certificates {
  /** Saves inert node/task dependencies. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly node: string,
    private readonly tasks: () => Tasks,
  ) {
    validateNodeName(node);
  }
  /** Reads native certificate metadata/PEM observations; requires authentication, not implicit trust. */
  async list(options: ReadOptions = {}): Promise<CertificateInfo[]> {
    return responseArray(
      await this.raw.get(["nodes", this.node, "certificates", "info"], options),
      parseCertificate,
    );
  }
  /** Installs an explicit certificate chain/key; requires Sys.Modify on node certificates. */
  async install(
    config: CertificateInstall,
    options: ReadOptions = {},
  ): Promise<CertificateInfo> {
    const parameters = operationParameters(
      config,
      {
        certificates: "string",
        key: "string",
        force: "boolean",
        restart: "boolean",
      },
      false,
    );
    if (
      typeof parameters.certificates !== "string" ||
      !parameters.certificates.trim()
    ) {
      throwValidationError("parameters", "required");
    }
    const value = await this.raw.post(
      ["nodes", this.node, "certificates", "custom"],
      {
        ...options,
        parameters,
      },
    );
    try {
      return parseCertificate(value);
    } catch {
      throw new ProxmoxResponseError(true);
    }
  }
  /** Removes the custom chain/key. Optional restart is explicit and can interrupt management access. */
  remove(
    options: ReadOptions & {
      /** Restart pveproxy after removal; default false. */ restart?: boolean;
    } = {},
  ): Promise<unknown> {
    const parameters = operationParameters(options, { restart: "boolean" });
    return this.raw.delete(["nodes", this.node, "certificates", "custom"], {
      ...(options.signal ? { signal: options.signal } : {}),
      parameters,
    });
  }
  /** Orders a native ACME certificate and returns its task; native worker restarts pveproxy. */
  async order(
    options: ReadOptions & {
      /** Explicitly replace an existing custom certificate. */ force?: boolean;
    } = {},
  ): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, { force: "boolean" });
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.post(
        ["nodes", this.node, "certificates", "acme", "certificate"],
        { ...(options.signal ? { signal: options.signal } : {}), parameters },
      ),
    );
  }
  /** Renews native ACME certificate; the remote worker can restart pveproxy and break local waiting. */
  async renew(
    options: ReadOptions & {
      /** Force renewal before native due date. */ force?: boolean;
    } = {},
  ): Promise<ProxmoxTask> {
    const parameters = operationParameters(options, { force: "boolean" });
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.put(
        ["nodes", this.node, "certificates", "acme", "certificate"],
        { ...(options.signal ? { signal: options.signal } : {}), parameters },
      ),
    );
  }
  /** Configures native ACME account/domain compounds without ordering a certificate or restarting services. */
  configureACME(
    config: {
      /** Native account/domain compound. */ acme?: string;
      /** Native domain slots 0–4. */ domains?: Readonly<
        Record<string, string>
      >;
      /** Optimistic native config digest. */ digest?: string;
    },
    options: ReadOptions = {},
  ): Promise<unknown> {
    const { domains, ...scalar } = config;
    const parameters = operationParameters(
      scalar,
      { acme: "string", digest: "string" },
      false,
    );
    for (const [key, value] of Object.entries(domains ?? {})) {
      if (!/^acmedomain[0-4]$/.test(key) || typeof value !== "string") {
        throwValidationError("parameters", "format");
      }
      parameters[key] = value;
    }
    return this.raw.put(["nodes", this.node, "config"], {
      ...options,
      parameters,
    });
  }
}
/** Explicit native ACME account lifecycle; this contacts the CA through Proxmox. */
export class ACMEAccounts {
  /** Saves shared native access without accepting terms or registering anything. @internal */
  constructor(
    private readonly raw: RawApi,
    private readonly tasks: () => Tasks,
  ) {}
  /** Lists account names without retrieving private account keys. */
  async list(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "acme", "account"], options),
      responseObject,
    );
  }
  /** Reads native account metadata, which remains caller-owned and potentially sensitive. */
  async info(
    name: string,
    options: ReadOptions = {},
  ): Promise<Record<string, unknown>> {
    validateAccount(name);
    return responseObject(
      await this.raw.get(["cluster", "acme", "account", name], options),
    );
  }
  /** Registers an account once; EAB fields must be supplied together and ToS acceptance is explicit. */
  async create(
    name: string,
    config: ACMEAccountConfig,
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    validateAccount(name);
    const parameters = operationParameters(
      config,
      {
        contact: "string",
        tos_url: "string",
        directory: "string",
        "eab-kid": "string",
        "eab-hmac-key": "string",
      },
      false,
    );
    if (
      !parameters.contact ||
      (parameters["eab-kid"] !== undefined) !==
        (parameters["eab-hmac-key"] !== undefined)
    ) {
      throwValidationError("parameters", "required");
    }
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.post(["cluster", "acme", "account"], {
        ...options,
        parameters: { ...parameters, name },
      }),
    );
  }
  /** Updates contacts, or explicitly refreshes metadata when contact is omitted. */
  async configure(
    name: string,
    config: {
      /** New native contact list; omit to refresh. */ contact?: string;
    } = {},
    options: ReadOptions = {},
  ): Promise<ProxmoxTask> {
    validateAccount(name);
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.put(["cluster", "acme", "account", name], {
        ...options,
        parameters: operationParameters(config, { contact: "string" }, false),
      }),
    );
  }
  /** Deactivates the account at its CA explicitly; not a local credential-file deletion. */
  async delete(name: string, options: ReadOptions = {}): Promise<ProxmoxTask> {
    validateAccount(name);
    return taskResponse(
      { tasks: this.tasks },
      await this.raw.delete(["cluster", "acme", "account", name], options),
    );
  }
}
/** Prevents account identifiers from becoming path or query syntax. */
function validateAccount(name: string): void {
  if (typeof name !== "string" || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(name)) {
    throwValidationError("parameters", "format");
  }
}

export { inspectCertificateChain } from "./chain.js";
export type { CertificateChainEntry } from "./chain.js";
