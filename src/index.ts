/** Package identity; importing this module performs no I/O. */
export const packageName = "@southlayer/proxmox";
export { ProxmoxClient, RawApi } from "./core/client.js";
export type { ClientOptions, RawOptions } from "./core/client.js";
export { HttpsTransport } from "./core/transport.js";
export type {
  Transport,
  TransportOptions,
  RequestOptions,
  Parameters,
  Method,
} from "./core/transport.js";
export { auth } from "./auth/index.js";
export type {
  Authentication,
  TokenCredentials,
  PasswordCredentials,
  TicketCredentials,
} from "./auth/index.js";
export { ProxmoxError } from "./errors.js";
export type { ErrorCode } from "./errors.js";
