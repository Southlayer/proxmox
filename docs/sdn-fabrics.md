# Native SDN Fabrics

`client.sdn.fabrics` exposes native list/get/create/all and node discovery.
`fabric.nodes` lists/creates node definitions; node and Fabric handles support
info/configure/delete. Native protocols are OpenFabric, OSPF, BGP and WireGuard in
the pinned schema. Configuration changes remain pending until an explicit existing
`client.sdn.apply()`; SDK construction never reads or changes infrastructure.

```typescript
await client.sdn.fabrics.create("mesh-01", {
  protocol: "openfabric",
  ip_prefix: "10.10.0.0/24",
  hello_interval: 3,
});
await client.sdn.fabrics.get("mesh-01").nodes.create("pve01", {
  protocol: "openfabric",
  ip: "10.10.0.1",
  interfaces: ["name=eno1"],
});
```

`list({running:true})` and `list({pending:true})` retain native view differences;
contradictory views are rejected. Native pending records may carry identities
under `pending`, so their unknown fields are preserved without fabricated IDs.
Info reads desired configuration. Write options support native digest and an
explicit existing SDN lock token. Update removals are repeated array keys and cannot
collide with supplied fields. No implicit lock acquisition/release or apply occurs.
The pinned delete schemas advertise neither digest nor lock-token; those controls
are rejected instead of silently pretending deletion is protected.

BGP/OSPF Fabrics can refer to a dedicated-VRF simple zone under native privilege
and compatibility checks. Native BGP Fabric/default-VRF controller conflicts are
preserved. Existing EVPN/BGP controllers and zones remain separate resources;
the SDK does not configure an independent routing daemon. Prefix-list/route-map
references remain native identifiers, not fabricated relationships. Native
protocol validation is authoritative, including immutable existing VRF zones.

Node creation/update additionally requires Sys.Modify on that node. Native
WireGuard key generation/ownership remains on Proxmox; the SDK accepts public key
and native peer/interface definitions and never modifies host kernel settings,
VFIO, drivers or private key files. Applying Fabric changes can disrupt routing;
no production or live routing convergence is certified by local contract tests.

Native prefix-list and route-map resources are documented in
[catalogs and routing policies](catalog-routing.md). Detailed topology projects
verified Fabric filter/VRF and map/prefix references without implying convergence.
