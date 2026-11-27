import { throwValidationError } from "../../errors.js";
import type { CloudInitConfiguration } from "./types.js";

/** Prevents custom user definitions from discarding the selected native account/key target. */
function validateIdentity(config: CloudInitConfiguration): void {
  const data = config.cloudConfig;
  const native = config.native;
  if (data === undefined) {
    return;
  }
  if (native.password !== undefined) {
    throwValidationError("parameters", "format");
  }
  if (
    native.username !== undefined &&
    data.user !== undefined &&
    data.user !== native.username
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    native.upgrade !== undefined &&
    data.package_upgrade !== undefined &&
    data.package_upgrade !== native.upgrade
  ) {
    throwValidationError("parameters", "format");
  }
  if (
    data.users !== undefined &&
    (native.username !== undefined || native.sshKeys !== undefined) &&
    (!Array.isArray(data.users) || !data.users.includes("default"))
  ) {
    throwValidationError("parameters", "format");
  }
}
/** Rejects simultaneous native addressing and complete replacement network-data ownership. */
function validateNetworkReplacement(config: CloudInitConfiguration): void {
  const native = config.native;
  const replacement =
    config.networkData !== undefined || native.custom?.network !== undefined;
  const addressing =
    native.networks !== undefined ||
    native.dns !== undefined ||
    native.searchDomains !== undefined;
  if (replacement && addressing) {
    throwValidationError("parameters", "format");
  }
}
/** Rejects opaque/generated user-data combinations and unsafe automatic password migration. */
function validateUserDataOwnership(config: CloudInitConfiguration): void {
  const generated =
    config.cloudConfig !== undefined || config.commands !== undefined;
  if (config.userData !== undefined && generated) {
    throwValidationError("parameters", "format");
  }
  const native = config.native;
  if (
    config.userData !== undefined &&
    (native.username !== undefined ||
      native.password !== undefined ||
      native.sshKeys !== undefined ||
      native.upgrade !== undefined)
  ) {
    throwValidationError("parameters", "format");
  }
  if (generated && native.password !== undefined) {
    throwValidationError("parameters", "format");
  }
}
/** Applies documented replacement/identity policies after structural input validation, before snapshots or I/O. */
export function validateConfigurationPolicy(
  config: CloudInitConfiguration,
): void {
  validateIdentity(config);
  validateNetworkReplacement(config);
  validateUserDataOwnership(config);
}
