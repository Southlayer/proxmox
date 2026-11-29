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
transitions. Overflow fails explicitly instead of silently dropping events. No poll
overlaps within a subscription. Backpressure pauses polling after each yielded event.
Early return/break aborts pending local waits/reads and releases snapshots; cancellation
never cancels remote tasks. Partial cluster failures remain explicit, and native
errors are not automatically retried. There is no persistence or delivery guarantee.
