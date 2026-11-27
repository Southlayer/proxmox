# Native IPAM

Use client.sdn.ipams.list/get/create for native PVE, NetBox and phpIPAM backend
configuration. External backend URLs are trusted deployment inputs executed by
Proxmox, not fetched by the SDK. The typed API requires HTTPS and never places
backend tokens in URLs/logs/errors. Native fingerprints and digests are supported.
Raw backend configuration can be sensitive and must be handled by the application.

```js
const allocations = await client.sdn.ipams.get("pve").allocations();
const addresses = client.sdn.vnets.get("v002711").addresses;
await addresses.assign({ ip: "10.10.10.20", mac: "02:00:00:00:00:20" });
// Explicit release of that application's mapping only:
await addresses.release({ ip: "10.10.10.20", mac: "02:00:00:00:00:20" });
```

assign/update/release call verified VNet /ips POST/PUT/DELETE endpoints. Native
allocation locking and backend concurrency remain authoritative. A local free-IP
calculation is not an atomic remote reservation; no independent allocation DB,
automatic address selection or invented free-address REST endpoint is provided.
The status endpoint exists only for built-in backend ID pve and includes applied
DHCP-enabled zones visible to the caller. It is not a complete ledger for every
subnet/backend. No GET VNet /ips endpoint is invented. Native DHCP allocations are
managed by Proxmox's zone/subnet settings, not an SDK DHCP server.

Addresses support IPv4/IPv6 and strict MAC validation. Same-zone identical CIDRs
collide in the native subnet identity; backend/routing overlap restrictions still
apply across zones. Explicit mapping mutations may affect DHCP/DNS immediately;
they must not be mistaken for staged topology writes. No unrelated mappings are
cleaned up automatically. Permissions require SDN.Allocate on the native VNet
zone path; status is ACL filtered. Authorized live backend/concurrency tests remain
pending. No tenant authorization or private-network-only policy is imposed.
