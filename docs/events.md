# Explicit infrastructure observations

`fleet.events.watch({resources:["qemu","lxc","node"],interval:2000,signal})`
returns a lazy async iterator. Region, cluster, location and label selectors use
Fleet metadata. Each demand-driven poll compares native aggregate inventory;
there is no native push stream and intermediate changes may be missed.

Events identify `provenance:"inferred"`. An absent resource is `resource-missing`,
not confirmed deletion: ACL changes and migrations can affect visibility.
Unavailable clusters emit availability observations and retain the prior baseline,
preventing false missing-resource transitions. Initial observations establish a
baseline without fabricating creation events. Node/guest native status changes are
compared; configuration, readiness and backend health are not inferred from unrelated
aggregate fields. Additional explicit sources can reuse `InfrastructureEvents`.

Only comparison fields are retained, bounded to 100000 resources and 10000 pending
transitions and 10000 cluster baselines/availability records. Overflow fails explicitly instead of silently dropping events. No poll
overlaps within a subscription. Backpressure pauses polling after each yielded event.
Early return/break aborts pending local waits/reads and releases snapshots; cancellation
never cancels remote tasks. Partial cluster failures remain explicit, and native
errors are not automatically retried. There is no persistence or delivery guarantee.

## Verified specialized observation sources

Single-cluster `client.events` and Fleet watchers support explicitly requested
`details:["configuration","storage","ceph","ha","tasks","guest-readiness","placement"]`.
Default aggregate lifecycle costs remain compatible. Native configuration digests
produce configuration-changed observations without retaining values. Storage/Ceph
health and native HA service states have distinct event types; task history status
is normalized without exposing native error text. Readiness means a successful
native Guest Agent ping, never proof of application or Cloud-Init completion.
Failed pings are unavailable evidence, not fabricated not-ready measurements.
Placement queries use existing capacity providers/algorithms and registered Fleet
restrictions; no scheduler, reservation or automatic provisioning is introduced.

Native detail reads are bounded to four workers and maxGuestReads (default 1000,
maximum 10000). Unavailable detail scopes emit source-unavailable and retain their
previous comparison baselines, preventing false config/storage/resource deletion
observations. A history entry disappearing is not treated as task completion.
All events remain inferred observations, not guaranteed native push delivery.
Caller cancellation, early break and client/Fleet shutdown stop local observation;
no remote guest process or task is terminated. Native sources are queried only
while next() is pending. Configuration/output secrets never enter event payloads.

After an observed cluster outage, the next successful cluster observation emits
`cluster-available` before resource transitions from the preserved baseline. This
means the selected source is reachable again, not proof of healthy quorum, guests
or every detail source. Unselected/removed clusters and iterator cleanup discard
retained availability state. Handle additive event types in application consumers.
