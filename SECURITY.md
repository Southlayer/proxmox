# Security policy

Report suspected vulnerabilities privately through the repository's GitHub private
vulnerability reporting channel when enabled. If unavailable, contact the repository
maintainers through their verified SOUTHLayer contact channel to arrange confidential
submission. Do not include credentials, private keys or customer infrastructure in
public issues. No response-time SLA is promised.

Include affected package/runtime/PVE versions, minimal reproduction, impact and
safe mitigation. Use disposable fixtures. Do not probe systems without authorization.
Maintain secure certificate/hostname verification; never globally disable TLS.
See docs/security.md for trust policies, sensitive data boundaries and visible audit
limitations. Runtime dependencies are absent, but this does not establish complete
security or production certification. Development-tool findings remain tracked.
