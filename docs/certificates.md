# Certificate and ACME administration

```ts
const certificates = client.nodes.get("pve01").certificates;
const information = await certificates.list();
// Explicit privileged management changes; do not run against production casually.
await certificates.configureACME({
  acme: "account=staging",
  domains: { acmedomain0: "domain=host.example.com" },
});
const task = await certificates.order();
await task.wait();
```

list reads native certificate metadata, PEM and validity Unix seconds. Local
inspectCertificateChain accepts up to 32 certificates/1 MiB and reports subject,
issuer, SHA-256 fingerprint, CA flag and validity Unix milliseconds. Inspection
is not hostname verification, chain trust, revocation validation or permission to
trust an unverified remote certificate. Returned certificates are never installed
into client trust automatically. TLS fingerprint enforcement remains unimplemented
rather than weakening CA/hostname trust semantics.

install accepts an explicit PEM chain, optional private key, force and restart.
Replacement and management restart are opt-in. remove deletes custom chain/key,
with optional restart; neither operation invents a task. Malformed install results
retain unknown remote-write outcomes. Both require Sys.Modify on
/nodes/{node}/certificates. Replacing or removing management certificates can
interrupt connectivity or make current trust configuration fail. Arrange an
independent recovery path and update trusted deployment configuration explicitly.
Private keys/EAB credentials must never appear in application logs or fixtures.

order and renew return native ACME worker tasks. Native workers can restart
pveproxy; successful submission does not prove certificate installation or continued
management connectivity. Do not resubmit after an ambiguous disconnect without
reconciliation. Renewal force is explicit. configureACME writes node config
account/domain compounds with an optional digest, without ordering automatically.
Domain slots are acmedomain0–4 in the pinned source; plugin/challenge provisioning
must be configured separately. No external CA connection occurs on construction.

client.acmeAccounts lists/reads/registers/updates/deactivates native CA accounts.
Supplying tos_url explicitly accepts CA terms; no default acceptance is added.
EAB identity/key must be paired. Registration/update/deactivation return native
tasks and contact the CA through PVE. Account API uses native root-default
permissions in the pinned schema, not arbitrary privileged-token equivalence.
No certificate replacement, CA ordering, account registration or live integration
operation was executed. Native ACME plugin catalog administration is not wrapped.
