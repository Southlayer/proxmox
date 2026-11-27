# Error diagnostics and unknown outcomes

All SDK failures retain the ProxmoxError base class and stable codes. Specific
subclasses distinguish validation, authentication, permissions, HTTP responses,
response representations, connections, deadlines, cancellation, shutdown and
capacity. Local validation includes fixed field/reason identifiers without values.

ProxmoxApiError.validationFields preserves only allowlisted parameter identifiers
from the pinned ticket schema: username, realm, password, otp, path, privs,
new-format and tfa-challenge. Messages, values and arbitrary server-provided keys
are withheld. The list is immutable and deterministically ordered. Unsupported
field names are omitted rather than trusted as safe diagnostic text.

For submitted writes, malformed, oversized or interrupted responses and non-auth
HTTP failures conservatively indicate outcomeUnknown. Reconcile remote state
before deciding whether to resubmit. Local pre-dispatch failures have known
outcomes; cancellation never implicitly cancels remote work.

GuestProcess.wait returns nonzero exits unless throwOnNonZero is requested, which
throws ProxmoxGuestProcessError (guest-process-failed) with numeric exit evidence
only. Local timeout/cancellation/shutdown leave the remote process running or
unknown. Malformed exec submissions preserve outcomeUnknown; reconcile before
retrying. Generic Guest Agent 5xx errors are not fabricated unavailable/unsupported
classifications because safe transport errors omit potentially sensitive text.

ProxmoxUnsupportedError (unsupported) identifies locally known scope limitations,
for example VNet aliases or node IP-set collections, before any request. It does
not guess that a remote generic 5xx is an unsupported command. Firewall/SDN/host
writes preserve existing unknown-outcome semantics and must be reconciled before
resubmission. Digest conflicts retain safe native API errors, not invented details.

Convenience Guest Agent exec errors preserve timeout/cancellation subclass
identity and include an optional acknowledged PID. No PID with outcomeUnknown
means command submission must be reconciled rather than retried. A known PID is
submission evidence only, never proof of termination after local abort/deadline.
