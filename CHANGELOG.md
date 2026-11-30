# Changelog

## Unreleased — roadmap continuation

- Preserve the owner-selected 0.1.3 version.
- Add Fleet registration, qualified observations/discovery, cross-cluster placement
  and capacity-derived metrics with independent client ownership.
- Add read-only greedy batch simulation, weighted capacity totals and native pools.
- Add managed configuration comparison and digest-bound single-attempt plans.
- Add explicit provisioning stages, bounded bulk execution, inferred events and
  observed topology traversal with specialized native detail sources.

- Complete unified template/image catalogs and native prefix-list/route-map policies,
  including sequence edits, pending map entries, explicit removals and safe native acknowledgements.
- Connect observed routing/storage dependencies without conflating external Ceph pools.
- Bind BGP/EVPN route policies and Fabric underlays, support native IS-IS settings,
  and project declared controller/interface/redistribution dependencies.
- Deduplicate caller-verified shared storage across clusters and propagate storage-only
  reservations through batch simulation without moving CPU/RAM reservations.
- Fix shared response parsing so storage IDs cannot become array indices.
- Report inferred cluster recovery, bound empty event baselines and encode explicit
  empty-prefix removal instead of silently omitting form parameters.
- Complete local API inventory/compatibility review, guarded integration profiles,
  Fleet/event benchmarks and independently installed package verification.
- Preserve live integration, documentation-tool audit and final release qualification gates.

## Earlier implementation cycle — package metadata 0.1.2

- Add native access, realm and API token administration with protected one-time secrets.
- Add VM current/history/watch metrics, explicit memory provenance and counter rates.
- Add read-only placement policies, capacity providers and explainable ranking.
- Complete typed LXC configuration/snapshots, HA groups/rules and replication observations.
- Add certificates/ACME, hardware mappings/passthrough and node administration.
- Expand disposable integration guards, local HTTPS/streaming/monitoring benchmarks
  and independent packed consumer verification. Live verification remains pending.
- Preserve the owner-selected 0.1.2 version and zero mandatory runtime dependencies.

The initial public npm release has occurred. The historical section below records
pre-publication development; it does not describe the current publication state.

## 0.1.0 — private development

- Added warning-free API reference generation for all public package entry points,
  public contract exports, internal composition-constructor annotations, complete
  GitBook navigation, local link validation and a read-only documentation workflow.

- Added scope-aware native datacenter/node/VM/VNet firewall rules/options, reusable
  groups, aliases, IP sets, macros and pure rule snapshots without activation defaults.

- Added explicit host network discovery, Linux/OVS/bond/VLAN configuration,
  pending metadata and operator-requested reload/reversion.

- Added explicit native SDN zone/controller/VNet/subnet resources, IPAM backend and
  address management, shared pending/apply/reversion and node zone status.

- Guarded existing custom Cloud-Init ownership with explicit digest-protected
  replacement; remote snippets remain application-owned and are never deleted.
- Completed Guest Agent information, readiness, PID process monitoring, bounded
  text/binary files and explicit administration with /guest-agent exports.
- Added repeated native string-array parameters without changing scalar encoding.

- Cloud-Init: verified native configuration, drives, pending/dump/regenerate;
  pure builder, snapshots, static/DHCP/SLAAC, SSH keys, scripts, files, packages,
  opaque YAML, MIME and explicit optional snippet deployment without runtime dependencies.
- Expanded typed VM config responses, normalized optional QEMU inputs and made
  shared task polling demand-driven with safe progress retention and capacity settings.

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
- Guest Agent and later resource families await review; the package stays private.
- Hardened TLS, runtime validation, safe paths and unknown write outcome reporting.
- Added specific error subclasses and independent cancellation of shared login waiters.
- Split authentication into credential and session modules; added declaration-level
  documentation checks and improved packaged IntelliSense.

### Phase 7 storage definitions

- Added lazy cluster storage definitions with typed backend settings, digest guards
  and explicit registration/update/removal; retained native generated configuration.
- Added lazy node storage capacity/content and typed volume allocation, attributes
  and explicitly confirmed deletion with native task/null response semantics.
- Added bounded native multipart uploads, explicit node-side URL downloads with
  certificate verification, checksum validation and native appliance downloads.
- Added native VM/node vzdump submissions, cluster calendar backup jobs, retention
  and protection settings, plus explicit prune previews/tasks. Pruning is off on
  creation unless callers explicitly enable native post-backup removal.
- Added explicit node-scoped QEMU restore using native archive/create semantics,
  with overwrite opt-in and automatic start/live restore disabled.
- Required explicit upload overwrite acknowledgement after verifying native cp/scp
  destination replacement; no atomic no-clobber guarantee is claimed.
- Added source-verified per-guest backup and per-image PBS restore progress,
  bounded transfer evidence, and native storage import/download phase parsers.

### Phase 8 Ceph

- Added lazy node-scoped distributed Ceph health/capacity/rate/PG observations,
  release discovery, explicit native initialization, CRUSH reads and safety evidence.
- Added typed MON/MGR/MDS discovery, explicit native creation/destruction and
  per-daemon start/stop/restart tasks, preserving scope-specific native evidence.
- Added bounded OSD/CRUSH topology discovery, remote metadata/LVM details, explicit
  BlueStore creation, in/out/scrub/service operations and separately confirmed
  OSD removal/device cleanup. Native root-default permissions remain unchanged.
- Added explicit cluster flag reads and single/bulk mutations, preserving native
  synchronous versus task semantics without hidden recovery suppression/restoration.
- Added native replicated/EC pool management, explicit Proxmox storage integration,
  guarded replica changes and destructive deletion without implicit storage/profile
  cleanup. Affected native stale-minimum updates are rejected before submission.
- Added native CephFS discovery/creation/removal with explicit backing-pool/storage
  cleanup controls and separate MDS/Proxmox storage integration.
- Reworked README into a developer landing page with honest unpublished/local
  installation instructions, implemented API examples and resource guides. Added
  authentication guidance and tarball checks for README documentation links.
- Completed Phase 7 and Phase 8 local checkpoints: 210 then 246 passing tests on
  Node 24.13.0/26.13.1, installed JS/TS ESM/CommonJS consumers, documentation/package
  link checks. Integrated owner documentation tooling has three moderate dev-only
  audit findings; production auditing is clean. The earlier SDK-only snapshot had
  zero findings. No live integration or benchmark certification.
- Preserved the documentation compiler alias while routing SDK builds/consumer
  checks through native TypeScript; pinned direct development tools and excluded
  generated API output from hand-formatting.

## Unreleased

- Add explicit client-local `tls.rejectUnauthorized` and `tls.ca` settings with
  secure defaults and validation of ambiguous or ignored trust configuration.

- Add initial LXC provisioning/lifecycle/configuration, native console descriptors,
  HA resource policies/observations, replication job management and historical RRD.
- Add explicit package subpaths, all-export packed checks, an opt-in read-only lab
  harness and reproducible local benchmarks. Comprehensive milestones remain open.
