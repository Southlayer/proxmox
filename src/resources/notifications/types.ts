/** Shared native notification configuration. */
export interface NotificationSettings {
  /** Operator comment; do not put credentials here. */ comment?: string;
  /** Explicitly disable this endpoint or matcher. */ disable?: boolean;
}
/** Native sendmail recipients and optional author metadata. */
export interface SendmailSettings extends NotificationSettings {
  /** Literal native recipient addresses or usernames. */ mailto?: readonly string[];
  /** Native user identities used as mail recipients. */ "mailto-user"?: readonly string[];
  /** Sender address. */ "from-address"?: string;
  /** Sender display author. */ author?: string;
}
/** Native Gotify endpoint; token is a sensitive explicit write. */
export interface GotifySettings extends NotificationSettings {
  /** Trusted Gotify destination URL; may trigger remote traffic when tested. */ server: string;
  /** Sensitive Gotify token, never cached by resource handles. */ token: string;
}
/** Native SMTP endpoint; TLS is the upstream default. */
export interface SMTPSettings extends SendmailSettings {
  /** Trusted SMTP server. */ server: string;
  /** Destination port; native defaults depend on selected mode. */ port?: number;
  /** Explicit transport mode; insecure disables encryption. */ mode?:
    "insecure" | "starttls" | "tls";
  /** Authentication username. */ username?: string;
  /** Sensitive SMTP password. */ password?: string;
  /** Required sender address. */ "from-address": string;
}
/** Native webhook endpoint; fields may contain secrets and are hidden by response wrappers. */
export interface WebhookSettings extends NotificationSettings {
  /** Trusted destination URL, never an SDK-owned HTTP request. */ url: string;
  /** Native lowercase method. */ method: "post" | "put" | "get";
  /** Native name/base64-value compounds; helper notificationValue() constructs them. */ header?: readonly string[];
  /** Base64-encoded native body template. */ body?: string;
  /** Sensitive native secret compounds. */ secret?: readonly string[];
}
/** Native matcher fields, including version-dependent expression matching. */
export interface MatcherSettings extends NotificationSettings {
  /** Native JSON expression; mutually exclusive with legacy match fields. */ expression?: string;
  /** Native exact/regex field expressions. */ "match-field"?: readonly string[];
  /** Native severities; native validation remains authoritative. */ "match-severity"?: readonly string[];
  /** Native calendar constraints. */ "match-calendar"?: readonly string[];
  /** Target endpoint names. */ target?: readonly string[];
  /** Combine legacy matches. */ mode?: "all" | "any";
  /** Invert legacy matching. */ "invert-match"?: boolean;
}
/** Explicit optimistic concurrency and optional-field deletion controls. */
export interface NotificationUpdate {
  /** Native SHA-1 config digest; stale writes fail natively. */ digest?: string;
  /** Optional fields to remove, serialized as repeated native array keys. */ delete?: readonly string[];
}
