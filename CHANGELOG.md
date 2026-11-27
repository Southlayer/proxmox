# Changelog

## 0.1.0 — private development

- Infrastructure Core: typed cluster discovery/version/VMID checks and lazy node
  information, status and CPU hardware access.
- Existing task handles, native history filters, bounded log pagination and
  cancellation; shared async monitoring with independent deadlines and cleanup.
- Added /tasks exports and extensible evidence-based progress parsing; no
  universal percentages or live Proxmox compatibility claims.

- Strict package foundation and initial HTTPS/client/auth implementation.
- Guest provisioning APIs remain deferred; the package stays private.
- Hardened TLS, runtime validation, safe paths and unknown write outcome reporting.
- Added specific error subclasses and independent cancellation of shared login waiters.
- Split authentication into credential and session modules; added declaration-level
  documentation checks and improved packaged IntelliSense.
