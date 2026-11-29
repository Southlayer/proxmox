# Native High Availability

```ts
await client.ha.resources.create("vm:105", { state: "stopped" });
const registration = client.ha.resources.get("vm:105");
await registration.configure({ state: "started" });
const observations = await client.ha.status();
```

VM and container IDs remain explicit (`vm:105`, `ct:200`). Registration can start a
guest through native defaults; specify desired state deliberately. Configuration
reads are distinct from CRM/LRM status and quorum observations. Reads require
Sys.Audit on /; registration, rules, migration and relocation require Sys.Console
on /. Maintenance uses PUT /nodes/{node}/maintenance, requiring Sys.Modify on /.
It requests maintenance only, without waiting for guest evacuation.

Migrate/relocate submit native orchestration requests. Responses can describe
requested node, co-migrated resources and blockers; they are not UPIDs or proof of
completed relocation. Relocation can stop/start the resource. Native affinity may
affect other resources. Status can be stale, and successful API acknowledgement
cannot prove failover readiness. Use explicit native observations and an authorized
failure/recovery drill. The SDK never schedules or retries these writes.

`client.ha.rules.create()` accepts native node-affinity or resource-affinity
policies. Resource positive affinity keeps guests together; negative keeps them
apart. Strict node rules may stop guests when no eligible node remains. Source
contracts include newer rule features which are not necessarily available on
older releases. Legacy groups and migrated rules are not interchangeable: the
pinned server rejects rule use before group migration, and rejects group use after
migration. The SDK never migrates groups implicitly. Legacy groups expose list/info/create/configure/delete. Rules expose
list/info/create/configure/delete. Neither API converts legacy groups.
Rule configure({ disable: false }) deletes the persisted disable key because the
pinned native updater discards false values; optional digests protect updates.

Deleting an HA registration does not delete the guest. Native HA recovery,
fencing, quorum, affinity conflicts, migration/storage restrictions and operational
safety remain the administrator's responsibility. No live failover or maintenance
verification has been performed.
