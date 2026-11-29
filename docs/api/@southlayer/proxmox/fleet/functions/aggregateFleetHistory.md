# Function: aggregateFleetHistory()

> **aggregateFleetHistory**(`series`, `aggregation?`): [`FleetHistoryPoint`](../interfaces/FleetHistoryPoint.md)[]

Defined in: [src/resources/fleet/metrics.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/metrics.ts#L25)

Sums AVERAGE rates only when every series has an exact aligned valid bucket.

## Parameters

### series

readonly [`FleetHistorySeries`](../interfaces/FleetHistorySeries.md)[]

### aggregation?

`"max"` \| `"average"` = `"average"`

## Returns

[`FleetHistoryPoint`](../interfaces/FleetHistoryPoint.md)[]
