import { throwValidationError } from "../../errors.js";
import {
  boundedText,
  networkIndex,
  publicKeys,
  serializeNative,
} from "./native.js";
import {
  copyConfiguration,
  mergeDocuments,
  generatedUserData,
  mergeNativeSettings,
} from "./data.js";
import type { CloudConfigDocument } from "./data.js";
import type {
  CloudInitConfiguration,
  NativeCloudInitConfig,
  CloudInitNetwork,
  SnippetReferences,
} from "./types.js";
import { commandArguments, fileDirective, scriptDirective } from "./scripts.js";
import type { CloudInitFileOptions, ScriptOptions } from "./scripts.js";
import { readCloudInitFile } from "./files.js";
import { cloudConfigMime } from "./mime.js";

/**
 * Pure mutable fluent builder; build/from return defensive snapshots. Native values
 * and custom documents remain separate. Methods never submit operations or start timers.
 * Conflicts throw sanitized validation errors; no setter silently merges arbitrary YAML.
 * @example new CloudInitBuilder().username('debian').sshKey(key).network(0,{ipv4:{mode:'dhcp'}}).build();
 */
export class CloudInitBuilder {
  private config: CloudInitConfiguration = { native: {} };
  /** Creates an empty builder with no inferred account, network, password or upgrade defaults. */
  constructor() {}
  /** Reuses a configuration by copying every nested map/list before mutation. */
  static from(config: CloudInitConfiguration): CloudInitBuilder {
    const builder = new CloudInitBuilder();
    builder.config = copyConfiguration(config);
    return builder;
  }
  /** Sets the desired guest account; repeated conflicting scalar assignments are rejected. */
  username(value: string): this {
    return this.native({ username: value });
  }
  /** Stores a sensitive native password/hash; incompatible with custom generated/opaque user-data. */
  password(value: string): this {
    return this.native({ password: value });
  }
  /** Appends one decoded OpenSSH public key, deduplicating exact lines. */
  sshKey(value: string): this {
    return this.sshKeys([value]);
  }
  /** Appends multiple decoded public keys without mutating the input list. */
  sshKeys(values: readonly string[]): this {
    return this.native(
      {
        sshKeys: [
          ...new Set([
            ...(this.config.native.sshKeys ?? []),
            ...publicKeys(values),
          ]),
        ],
      },
      ["sshKeys"],
    );
  }
  /** Adds DNS server addresses; duplicate exact addresses are omitted. */
  dns(values: readonly string[]): this {
    if (!Array.isArray(values)) {
      throwValidationError("parameters", "type");
    }
    return this.native(
      { dns: [...new Set([...(this.config.native.dns ?? []), ...values])] },
      ["dns"],
    );
  }
  /** Adds DNS search domains without replacing existing domains. */
  searchDomains(values: readonly string[]): this {
    if (!Array.isArray(values)) {
      throwValidationError("parameters", "type");
    }
    return this.native(
      {
        searchDomains: [
          ...new Set([...(this.config.native.searchDomains ?? []), ...values]),
        ],
      },
      ["searchDomains"],
    );
  }
  /** Adds one net0–31 addressing definition; incompatible redefinitions are rejected. */
  network(index: number, value: CloudInitNetwork): this {
    networkIndex(index);
    const networks = this.config.native.networks ?? {};
    if (
      networks[index] !== undefined &&
      JSON.stringify(networks[index]) !== JSON.stringify(value)
    ) {
      throwValidationError("parameters", "format");
    }
    return this.native({ networks: { ...networks, [index]: value } }, [
      "networks",
    ]);
  }
  /** Selects a verified native datasource image format, not a guest compatibility guarantee. */
  type(value: NonNullable<NativeCloudInitConfig["type"]>): this {
    return this.native({ type: value });
  }
  /** Controls native package upgrades and preserves the explicit value in generated user-data. */
  upgrade(value: boolean): this {
    return this.native({ upgrade: value });
  }
  /** References existing snippets; never deploys or deletes a remote file. */
  custom(value: SnippetReferences): this {
    return this.native({ custom: value });
  }
  /** Adds package names in deterministic first-seen order; packages are installed only inside the guest. */
  packages(values: readonly string[]): this {
    if (
      !Array.isArray(values) ||
      values.some(
        (value) =>
          typeof value !== "string" ||
          value.length === 0 ||
          /[\r\n\0]/.test(value),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    return this.directives({ packages: values });
  }
  /** Requests guest package-index refresh, distinct from upgrading packages. */
  packageUpdate(value: boolean): this {
    if (typeof value !== "boolean") {
      throwValidationError("parameters", "type");
    }
    return this.directives({ package_update: value });
  }
  /** Sets a guest timezone directive; guest availability remains server/image-dependent. */
  timezone(value: string): this {
    return this.directives({ timezone: boundedText(value) });
  }
  /** Sets an explicit guest hostname directive without changing VM metadata. */
  hostname(value: string): this {
    return this.directives({ hostname: boundedText(value) });
  }
  /**
   * Accepts opaque complete user YAML without parsing/modification. Cannot combine with
   * generated directives or native identity/upgrade fields; use a reviewed parser externally to merge.
   */
  yaml(value: string): this {
    return this.payload("userData", value);
  }
  /** Sets complete opaque network-data; it replaces, rather than merges, generated addressing. */
  networkData(value: string): this {
    return this.payload("networkData", value);
  }
  /** Sets complete provider-specific metadata; never infers instance IDs. */
  metaData(value: string): this {
    return this.payload("metaData", value);
  }
  /** Sets complete vendor-data; guest/datasource support must be verified by the application. */
  vendorData(value: string): this {
    return this.payload("vendorData", value);
  }
  /** Adds JSON-compatible directives with documented list/conflict policies; never parses YAML. */
  cloudConfig(value: CloudConfigDocument): this {
    return this.directives(value);
  }
  /** Adds a literal executable and argv to the ordered fail-fast guest runner; never evaluates a host shell. */
  runCommand(command: string, ...args: string[]): this {
    const argv = commandArguments(command, args);
    this.config = copyConfiguration({
      ...this.config,
      commands: [...(this.config.commands ?? []), argv],
    });
    return this;
  }
  /** Creates a guest file with explicit permissions using safely encoded write_files data. */
  writeFile(path: string, options: CloudInitFileOptions): this {
    return this.directives(fileDirective(path, options));
  }
  /**
   * Adds encoded guest file data and an ordered invocation; never executes locally.
   * @param content - Exact bounded UTF-8 script text with a guest-compatible shebang.
   * @param options - Literal guest environment values, kept out of automatic logs/errors.
   * @returns This builder; existing snapshots remain independent.
   * @throws {ProxmoxValidationError} For invalid data, size or conflicting configuration.
   */
  script(content: string, options: ScriptOptions = {}): this {
    const previous = this.config;
    const script = scriptDirective(content, options);
    try {
      this.directives(script.data);
      const [command, ...args] = script.command;
      this.runCommand(command ?? "", ...args);
    } catch (error) {
      this.config = previous;
      throw error;
    }
    return this;
  }
  /** Synchronously reads a trusted regular UTF-8 file up to 256 KiB; do not use in hot server paths. */
  loadScript(path: string, options: ScriptOptions = {}): this {
    return this.script(readCloudInitFile(path), options);
  }
  /** Synchronously loads a complete opaque YAML document up to 256 KiB; never parses/concatenates it. */
  loadYaml(path: string): this {
    return this.yaml(readCloudInitFile(path));
  }
  /**
   * Extends a preset with conflict detection; arrays/fields follow the same policies as setters.
   * Scalars must agree; no unknown recursive merge or implicit override is performed.
   */
  extend(value: CloudInitConfiguration): this {
    const other = copyConfiguration(value);
    const previous = this.config;
    try {
      this.config = copyConfiguration({
        ...this.config,
        native: mergeNativeSettings(this.config.native, other.native),
      });
      if (other.cloudConfig !== undefined) {
        this.directives(other.cloudConfig);
      }
      if (other.commands !== undefined) {
        for (const [command, ...args] of other.commands) {
          this.runCommand(command ?? "", ...args);
        }
      }
      for (const key of [
        "userData",
        "networkData",
        "metaData",
        "vendorData",
      ] as const) {
        if (other[key] !== undefined) {
          this.payload(key, other[key]);
        }
      }
    } catch (error) {
      this.config = previous;
      throw error;
    }
    return this;
  }
  /** Returns a bounded defensive snapshot without file/network I/O or implicit snippet deployment. */
  build(): CloudInitConfiguration {
    return copyConfiguration(this.config);
  }
  /** Exports only native parameters; payload deployment must be explicit and separate. */
  toProxmox(): import("../../core/transport.js").Parameters {
    if (
      this.config.cloudConfig !== undefined ||
      this.config.commands !== undefined ||
      this.config.userData !== undefined ||
      this.config.networkData !== undefined ||
      this.config.metaData !== undefined ||
      this.config.vendorData !== undefined
    ) {
      throwValidationError("parameters", "format");
    }
    return serializeNative(this.config.native);
  }
  /** Exports generated JSON-compatible YAML or exact opaque YAML; native-only snapshots have no custom user-data. */
  toYaml(): string {
    const data = generatedUserData(this.config);
    if (data === undefined) {
      throwValidationError("parameters", "required");
    }
    return data;
  }
  /** Exports one complete cloud-config MIME part; boundary generation performs no file/network I/O. */
  toMime(): string {
    return cloudConfigMime(this.toYaml());
  }
  /** Merges validated native scalar settings; selected list/map setters own their explicit merge policy. */
  private native(
    value: NativeCloudInitConfig,
    replace: readonly string[] = [],
  ): this {
    for (const [key, item] of Object.entries(value)) {
      if (item === undefined) {
        throwValidationError("parameters", "required");
      }
      const existing = this.config.native[key as keyof NativeCloudInitConfig];
      if (
        !replace.includes(key) &&
        existing !== undefined &&
        JSON.stringify(existing) !== JSON.stringify(item)
      ) {
        throwValidationError("parameters", "format");
      }
    }
    this.config = copyConfiguration({
      ...this.config,
      native: { ...this.config.native, ...value },
    });
    return this;
  }
  /** Applies deterministic directive policies atomically before replacing builder state. */
  private directives(value: CloudConfigDocument): this {
    this.config = copyConfiguration({
      ...this.config,
      cloudConfig: mergeDocuments(this.config.cloudConfig ?? {}, value),
    });
    return this;
  }
  /** Assigns one opaque payload without silent replacement or unsafe concatenation. */
  private payload(
    key: "userData" | "networkData" | "metaData" | "vendorData",
    value: string,
  ): this {
    boundedText(value);
    if (this.config[key] !== undefined && this.config[key] !== value) {
      throwValidationError("parameters", "format");
    }
    this.config = copyConfiguration({ ...this.config, [key]: value });
    return this;
  }
}
