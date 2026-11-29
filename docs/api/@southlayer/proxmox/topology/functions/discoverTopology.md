# Function: discoverTopology()

> **discoverTopology**(`client`, `cluster`, `options?`): `Promise`\<[`InfrastructureTopology`](../classes/InfrastructureTopology.md)\>

Defined in: [src/resources/topology/discovery.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/discovery.ts#L109)

Collects only explicit verified native relationships, reporting every failed optional inventory.

## Parameters

### client

[`ProxmoxClient`](../../classes/ProxmoxClient.md)

### cluster

`string`

### options?

[`TopologyDiscoveryOptions`](../interfaces/TopologyDiscoveryOptions.md) = `{}`

## Returns

`Promise`\<[`InfrastructureTopology`](../classes/InfrastructureTopology.md)\>
