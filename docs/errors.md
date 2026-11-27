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
