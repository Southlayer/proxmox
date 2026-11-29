/** Native notification configuration, never an SDK delivery service. @module @southlayer/proxmox/notifications */
import type { RawApi } from "../../core/client.js";
import type { ReadOptions } from "../../shared/data.js";
import { responseArray, responseObject } from "../../shared/data.js";
import { NotificationEntries, validateNotificationName } from "./entries.js";
import type {
  SendmailSettings,
  GotifySettings,
  SMTPSettings,
  WebhookSettings,
  MatcherSettings,
} from "./types.js";
export {
  NotificationConfiguration,
  NotificationEntries,
  NotificationEntry,
  notificationValue,
} from "./entries.js";
export type {
  NotificationSettings,
  SendmailSettings,
  GotifySettings,
  SMTPSettings,
  WebhookSettings,
  MatcherSettings,
  NotificationUpdate,
} from "./types.js";
/** Explicit native targets, endpoints and routing matchers. */
export class Notifications {
  /** Native sendmail endpoints. */ readonly sendmail: NotificationEntries<SendmailSettings>;
  /** Native Gotify endpoints. */ readonly gotify: NotificationEntries<GotifySettings>;
  /** Native SMTP endpoints. */ readonly smtp: NotificationEntries<SMTPSettings>;
  /** Native webhook endpoints. */ readonly webhook: NotificationEntries<WebhookSettings>;
  /** Native notification routing matchers. */ readonly matchers: NotificationEntries<MatcherSettings>;
  /** Composes verified endpoint schemas without reading or sending notifications. @internal */
  constructor(private readonly raw: RawApi) {
    const common = { comment: "string", disable: "boolean" } as const;
    const mail = { "from-address": "string", author: "string" } as const;
    const path = ["cluster", "notifications"];
    this.sendmail = new NotificationEntries(
      raw,
      [...path, "endpoints", "sendmail"],
      { scalars: { ...common, ...mail }, arrays: ["mailto", "mailto-user"] },
    );
    this.gotify = new NotificationEntries(
      raw,
      [...path, "endpoints", "gotify"],
      {
        scalars: { ...common, server: "string", token: "string" },
        arrays: [],
        required: ["server", "token"],
      },
    );
    this.smtp = new NotificationEntries(raw, [...path, "endpoints", "smtp"], {
      scalars: {
        ...common,
        ...mail,
        server: "string",
        port: "integer",
        mode: ["insecure", "starttls", "tls"],
        username: "string",
        password: "string",
      },
      arrays: ["mailto", "mailto-user"],
      required: ["server", "from-address"],
    });
    this.webhook = new NotificationEntries(
      raw,
      [...path, "endpoints", "webhook"],
      {
        scalars: {
          ...common,
          url: "string",
          method: ["post", "put", "get"],
          body: "string",
        },
        arrays: ["header", "secret"],
        required: ["url", "method"],
      },
    );
    this.matchers = new NotificationEntries(raw, [...path, "matchers"], {
      scalars: {
        ...common,
        expression: "string",
        mode: ["all", "any"],
        "invert-match": "boolean",
      },
      arrays: ["match-field", "match-severity", "match-calendar", "target"],
      matcher: true,
    });
  }
  /** Lists native target summaries; does not expose backend configuration. */
  async targets(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(["cluster", "notifications", "targets"], options),
      responseObject,
    );
  }
  /** Explicitly sends a native test notification; acknowledgement does not prove recipient delivery. */
  test(name: string, options: ReadOptions = {}): Promise<unknown> {
    validateNotificationName(name);
    return this.raw.post(
      ["cluster", "notifications", "targets", name, "test"],
      options,
    );
  }
  /** Lists native matcher metadata fields without inventing event types. */
  async fields(options: ReadOptions = {}): Promise<Record<string, unknown>[]> {
    return responseArray(
      await this.raw.get(
        ["cluster", "notifications", "matcher-fields"],
        options,
      ),
      responseObject,
    );
  }
}
