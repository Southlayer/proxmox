# Native resource pools

`client.pools.list()` discovers ACL-visible pools. `client.pools.get("production")`
creates an inert handle; `pool.members.list()` reads native observations.
`pools.create(id, comment)` creates only pool configuration.
`pool.configure({vms:[105,200],storage:["local"]})` adds explicit memberships;
`delete:true` removes the supplied members. Moving a guest from another pool
requires explicit `allowMove:true`. No member resource is implicitly deleted.
`pool.delete()` removes pool configuration subject to native restrictions.

Nested pool IDs use modern collection query/form endpoints. ACLs remain managed
through `client.access.acl`, with native `/pool/<id>` paths. Pools organize native
permissions and resources; they are not independent tenant isolation or quotas.
