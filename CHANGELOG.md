# Changelog

## 0.1.0 — private development

- Aligned npm license metadata with the existing MIT LICENSE; publication remains private.

- QEMU/KVM: lazy VM discovery/handles, create/clone/template/migration/deletion,
  power management, active/desired/pending configuration, digest guards, disks,
  NICs and snapshots using shared native task handles.
- Pure VMConfigBuilder with defensive snapshots, explicit units and shared native
  device serializers. Added /qemu exports and source-verified transfer phase parsers.

- Infrastructure Core: typed cluster discovery/version/VMID checks and lazy node
  information, status and CPU hardware access.
- Existing task handles, native history filters, bounded log pagination and
  cancellation; shared async monitoring with independent deadlines and cleanup.
- Added /tasks exports and extensible evidence-based progress parsing; no
  universal percentages or live Proxmox compatibility claims.

- Strict package foundation and initial HTTPS/client/auth implementation.
- Cloud-Init and later resource families remain deferred; the package stays private.
- Hardened TLS, runtime validation, safe paths and unknown write outcome reporting.
- Added specific error subclasses and independent cancellation of shared login waiters.
- Split authentication into credential and session modules; added declaration-level
  documentation checks and improved packaged IntelliSense.
