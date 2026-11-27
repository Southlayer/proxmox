# Native firewall resources

`client.firewall`, `node.firewall`, `vm.firewall` and `vnet.firewall` are lazy.
No activation, default-policy change, network apply or background polling occurs
on construction. Firewall mutations may affect live traffic; all are explicit.
Review management access and out-of-band recovery before administrative changes.

```js
const rules = await vm.firewall.rules.list();
await vm.firewall.rules.create({
  direction: "in",
  action: "ACCEPT",
  protocol: "tcp",
  destinationPort: "443",
  enabled: true,
  comment: "HTTPS",
});
const current = await vm.firewall.rules.get(0).config();
await vm.firewall.rules
  .get(0)
  .update({ enabled: false }, { digest: current.digest });
```

New native rules are prepended and remain disabled when enabled is omitted; the
SDK never silently enables them. Positions are not stable identities. Concurrent
inserts/reorders can stale handles: use a freshly read native list digest for
update/move/delete and coordinate callers. move(position) sends only moveto plus
optional digest, since native moveto ignores other updates. Field removal uses
native names, e.g. `{delete:"comment,dport"}`. No automatic retries occur.

FirewallRuleBuilder is a pure fluent helper with defensive snapshots:

```js
const rule = new FirewallRuleBuilder()
  .direction("in")
  .action("ACCEPT")
  .match({
    protocol: "tcp",
    destinationPort: "80,443",
    source: "+dc/web_clients",
  })
  .build();
```

Address fields support IPv4/IPv6, canonical CIDRs, native same-family lists/ranges,
IP sets (+dc/name, +guest/name, +sdn/name) and aliases (dc/name, guest/name).
Native permission/reference resolution remains authoritative. Ports support service
names, numeric values 0–65535 and inclusive colon ranges. Service/protocol/macro/
ICMP names are checked against Proxmox's actual installed tables, not a fabricated
SDK host copy. Inputs reject newlines, compound/path injection, mixed families,
reversed ranges and contradictory ICMP protocols.

| Scope          | Rules                           | Options                                           | Reusable objects                      |
| -------------- | ------------------------------- | ------------------------------------------------- | ------------------------------------- |
| Datacenter     | in/out/forward/group            | enable, policies, ebtables                        | groups, aliases, IP sets, macros/refs |
| Node           | in/out/forward/group            | enable, nftables, NDP, logging                    | native shared references only         |
| VM             | in/out/group                    | enable, in/out policies, MAC/IP/DHCP/NDP/RA, logs | aliases, IP sets, refs                |
| VNet           | forward/group                   | enable, forward policy/logging                    | native shared group references only   |
| Security group | in/out/forward, no nested group | none                                              | shared datacenter resource            |

Unsupported collections throw ProxmoxUnsupportedError before dispatch. Scope
options are explicitly validated; node policy_in is not invented. More advanced
native options remain accessible via raw API. Missing response settings retain
native raw values; no effective/default policies are inferred.

```js
const group = await client.firewall.securityGroups.create({
  name: "web-production",
  comment: "Reusable web rules",
});
await group.rules.create({
  direction: "in",
  action: "ACCEPT",
  protocol: "tcp",
  destinationPort: "443",
  enabled: true,
});
await vm.firewall.rules.create({
  direction: "group",
  action: group.name,
  enabled: true,
});
const addresses = await client.firewall.ipSets.create({ name: "web_clients" });
await addresses.add({ cidr: "2001:db8::/64" });
await client.firewall.aliases.create({ name: "web_ip", cidr: "192.0.2.10" });
```

Groups are cluster-shared, not tenant objects. Group update uses native POST
rename semantics; renaming can rewrite references across host/guest configuration.
Group metadata is obtained from the native group list; the group GET path itself
lists rules, without an invented /rules suffix. Group deletion has no native
digest parameter. Application ownership/authorization is required for shared objects.

IP sets expose list/add/entry/updateEntry/remove, metadata update/rename and
explicit delete. Normal delete does not force member deletion; force:true is an
explicit destructive request. Entry creation has no native digest; existing-entry
updates/removals accept one. Set rename/metadata uses collection POST with rename.
Aliases support list/get/config/create/update/rename/delete. Native names, shared
references and digests are preserved, and no automatic unrelated cleanup occurs.

The same native configuration endpoints serve legacy and nftables backends, but
effectiveness differs. Forward/VNet rules and VRF connection isolation depend on
native backend/version/topology support. Node nftables selection is explicit and
never switched automatically. Source-pinned pve-manager warns that legacy guest
firewall bridges share conntrack state across zone VRFs; review nftables support
for overlapping routing domains. VXLAN alone is not a security guarantee.

MAC filtering, IP filters/IP sets, DHCP permissions and RA restrictions can reduce
spoofing/abuse when configured correctly, but neither the SDK nor a VNI certifies
tenant isolation. Do not expose privileged firewall APIs to untrusted tenants.
No firewall is disabled or broad Internet forwarding inserted by the SDK.

Native reads/writes require scope-specific Sys.Audit/Sys.Modify, VM.Audit/
VM.Config.Network or SDN.Audit/SDN.Allocate. See compatibility.md for schemas.
Rule arrays have no native pagination and remain bounded by the HTTP response
cap. No live firewall backend, packet flow or isolation certification was performed.
