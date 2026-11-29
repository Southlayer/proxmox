# Image catalogs and native routing policies

`client.templates.list()` discovers native QEMU/LXC template flags through one
aggregate request; names never imply template status. find(type, vmid) resolves an
explicit typed template. `client.images.list({node,storage,content})` unifies ISO,
LXC archive, import/cloud-image and native volume discovery. Missing categories
stay unclassified; formats do not invent template versions or an image registry.
`images.content(node,storage)` returns the existing native content resource for
explicit checksum-aware transfers and deletion. No download occurs during discovery.
Fleet inventory exposes templates() and images(scope, selectors) with qualified
partial results. Application metadata remains application-owned.

`sdn.prefixLists` lists/creates/reads/replaces/deletes native pending prefix policies.
`sdn.routeMaps` lists native maps and creates/configures/deletes ordered entries.
Native set/match compounds use repeated array keys. prefixPolicyEntry() serializes
typed permit/deny prefixes. Digest and existing lock ownership are explicit; no
method applies or activates routing. Existing sdn.apply() remains separate.

Contracts use pve-network 024540f0a61c90d4a39045c1ebbb3e5883a30e84,
API2/Network/SDN/PrefixLists and RouteMaps submodules and corresponding schema
modules. Prefix collection GET/POST uses /cluster/sdn/prefix-lists; item GET/PUT/
DELETE uses /{id}. Route entry POST uses /cluster/sdn/route-maps/entries;
GET map entries uses /entries/{route-map-id}, and PUT/DELETE uses
/entries/{route-map-id}/entry/{order}. Writes return native null acknowledgements,
not tasks. Native SDN.Audit/Allocate privileges, reference checks, reserved policy
names and version constraints remain authoritative. Live routing is unverified.

For sequence-specific prefix edits, use
`sdn.prefixLists.prefixEntries("public").create({action:"permit",prefix:"::/0",seq:10})`,
then `configure(10,{delete:["le"]},{digest})`, `info(10)`, `list()` or `delete(10)`.
The sequence child path is `/prefix-lists/{id}/entries/{url_seq}`; entry POST and
DELETE do not accept digest, while PUT does. Whole-list replacement remains
available separately. Route-map updates accept an explicit `delete` array for
set/match/call/exit-action; omitted properties are never deleted. Route-map list
supports desired/running observations, not the prefix-list pending view.
Malformed write acknowledgements produce a typed response error with unknown
remote outcome; submitted writes are never retried.

Detailed topology (`include:["storage","sdn","fabrics"]`) projects native RBD
pool and CephFS filesystem references, route-map calls/prefix matches, fabric
route filters and fabric VRF-zone references. Backend definitions require
Datastore.Allocate and can contain secrets; only dependency IDs enter the graph.
Reference-only vertices do not establish backend health, external Ceph cluster
identity or successful route convergence. Optional failures are reported; strict
mode rejects failed inventories. Native fabric/route-map reference checks are
also documented by the pinned source. Ceph storage references cannot certify
that a configured external Ceph backend belongs to the node-local Ceph cluster.

Ceph backend reference identities are storage-qualified and use separate vertex
types from node-local Ceph pool observations. Equal pool names alone never merge
an external backend into the local Ceph graph.

`routeMaps.info(id,{running:true})` and `info(id,{pending:true})` read the
verified per-map entry views. These views are supported on `/entries/{id}` even
though the top-level map list lacks pending. `entryInfo(id,order)` reads a single
native desired entry; prefix-list item/sequence reads do not accept these views.

BGP and EVPN controller configuration also accepts `route-map-in` and
`route-map-out`. EVPN accepts a native `fabric` underlay instead of peers; explicitly
supplying both is rejected. These are verified plugin properties on the existing
controller POST/PUT endpoints, not new routing APIs. Native SDN.Use/Allocate
reference checks and a separately requested apply remain authoritative.
Detailed topology links zones to their declared controllers, controllers to native
policy/underlay references, redistribution compounds to route maps and internal
Fabric membership records to declared host interfaces. External WireGuard Fabric
members are not invented as Proxmox nodes. Peer IPs do not imply node identity.

The native IS-IS controller plugin is also exposed through the existing collection:
`controllers.create({id:"isis01",type:"isis",node:"pve01","isis-domain":"underlay","isis-net":"49.0001.0000.0001.00","isis-ifaces":["eno1"]})`.
The SDK validates the pinned NET/domain/interface formats and sends the native
comma-separated interface list. IS-IS has no BGP ASN requirement. Its dedicated
public settings/configuration types preserve the existing BGP/EVPN type aliases.
It is distinct from OpenFabric, and applies only after explicit native SDN apply.

An empty whole-prefix replacement explicitly sends native `delete=entries`; it
does not send an empty repeated form array, which would disappear on the wire.
Use the explicit `delete` array to clear route-map set/match fields; empty set/match
arrays are rejected instead of silently becoming an unmanaged no-op.

`prefixLists.list({verbose:true})` retrieves native entry metadata and the config
digest needed for optimistic concurrency. Route-map top-level inventory rejects
verbose; its per-map `info` entries already contain native digest observations.

`routeMaps.entries({running:true})` reads the verified all-entry endpoint in one
ACL-filtered request; pending/desired views are also supported, without a verbose
parameter. Topology uses this aggregate rather than one request per route map.
Storage relationships skip non-Ceph and invisible definitions and reuse indexed
backend references when available, reading protected config only as a fallback.
