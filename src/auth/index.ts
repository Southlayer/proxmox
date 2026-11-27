/** Authentication configuration exports; importing the barrel performs no login or I/O. */
export { auth } from "./credentials.js";
export type {
  Authentication,
  TokenCredentials,
  PasswordCredentials,
  TicketCredentials,
} from "./credentials.js";
