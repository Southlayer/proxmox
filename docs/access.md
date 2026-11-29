# Native access administration

```ts
const access = client.access;
await access.users.create("automation@pve", { enable: true });
await access.groups.create("operators", { comment: "Operations" });
await access.users.configure("automation@pve", {
  groups: "operators",
  append: true,
});
await access.roles.create("GuestObserver", { privs: "VM.Audit" });
await access.acl.configure({
  path: "/vms/100",
  users: "automation@pve",
  roles: "GuestObserver",
  propagate: false,
});
const created = await access.users.tokens("automation@pve").create("sdk");
try {
  // Deliver created.secret() through an application-owned secure channel once.
} finally {
  created.close();
}
```

All writes are explicit and synchronous native acknowledgements, never synthetic
tasks. User activation/deactivation uses enable; group membership uses users with
replace semantics unless append=true. Password changes use users.password and
cannot be authenticated by an API token upstream; PAM changes affect only the
responding host. Permission inspection accepts user or full token identity.
Realm discovery uses access.realms(); interactive realms are not password flows.

Token creation defaults privilege separation on, assigns no ACL automatically,
and exposes the one-time secret only through explicit secret(). Automatic JSON
and inspection omit it. Expiry is Unix seconds; zero follows native lifetime
policy. Changing metadata never silently rotates or persists credentials.
Malformed token creation responses retain unknown-write-outcome evidence.

Native permission checks remain authoritative: user creation requires realm
allocation and group/user management privileges; group creation Group.Allocate;
custom roles Sys.Modify on /access; ACL changes Permissions.Modify or native
restricted delegation. Reads are ACL-filtered, not existence proofs. Do not expose
raw access operations to tenants. ACL propagation can affect many descendants.
No automatic elevation or rollback is performed. Resource paths reject traversal
and unsafe separators; the server validates valid native resource roots.

Realm definitions are managed through access.domains.list/info/create/configure/delete;
existing access.realms() remains compatible. Verified LDAP/AD/OpenID subsets are
typed, with a local plugin discriminator omitted from updates. Directory creation
defaults to LDAPS with certificate verification; updates preserve existing trust
unless explicitly changed. Native realm operations require Realm.Allocate on
/access/realm. No directory synchronization or automatic user elevation occurs.
Interactive OpenID login is not a password strategy.

access.privileges() reads the native built-in Administrator role, whose source
definition includes all native privileges, rather than inventing a catalog endpoint. No live permission
matrix, realm or token revocation test has been run.
