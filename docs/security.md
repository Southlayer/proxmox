# Security and troubleshooting

Endpoints and CA roots are trusted application deployment settings. Applications
must authorize tenant requests and restrict deployment origins to prevent SSRF.
Never accept arbitrary customer endpoints, paths, credentials or raw API actions.
TLS and hostname validation cannot be disabled through the SDK. No redirects,
automatic retries, telemetry, logging or global dispatcher mutations occur.

Use least-privilege, privilege-separated API tokens. Keep credentials in a secret
manager; do not print auth objects. Close drops SDK session references but cannot
securely erase JavaScript strings. Supplied transport instances remain caller-owned.

Check `ProxmoxError.code`; certificate failures map to `connection`. Supply your
CA PEM rather than disabling TLS. `capacity` means reduce caller concurrency.
An unknown write outcome requires reconciliation before resubmitting.

Known gaps: granular error subclasses, safe field-error preservation, explicit MFA
response flow, cancellation during shared login and full TLS contract coverage.
Treat this as an initial implementation, not a production-readiness certification.
