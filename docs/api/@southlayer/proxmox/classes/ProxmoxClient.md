# Class: ProxmoxClient

Defined in: [src/core/client.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L140)

Independent cluster client; construction performs no I/O or background polling.
Close it after use to release owned sockets and credential references.

## Example

```ts
const client = new ProxmoxClient({ endpoint, auth: auth.token({ id, secret }) });
try {
  const version = await client.version();
} finally {
  await client.close();
}
```

## Constructors

### Constructor

> **new ProxmoxClient**(`options`): `ProxmoxClient`

Defined in: [src/core/client.ts:334](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L334)

Validates configuration before composing client-owned transport and lifecycle state.

#### Parameters

##### options

[`ClientOptions`](../interfaces/ClientOptions.md)

#### Returns

`ProxmoxClient`

## Properties

### raw

> `readonly` **raw**: [`RawApi`](RawApi.md)

Defined in: [src/core/client.ts:288](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L288)

Authenticated low-level API; responses remain unknown.

## Accessors

### access

#### Get Signature

> **get** **access**(): [`Access`](../access/classes/Access.md)

Defined in: [src/core/client.ts:235](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L235)

Explicit native account/permission administration.

##### Returns

[`Access`](../access/classes/Access.md)

***

### acmeAccounts

#### Get Signature

> **get** **acmeAccounts**(): [`ACMEAccounts`](../certificates/classes/ACMEAccounts.md)

Defined in: [src/core/client.ts:220](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L220)

Explicit cluster ACME account administration.

##### Returns

[`ACMEAccounts`](../certificates/classes/ACMEAccounts.md)

***

### backups

#### Get Signature

> **get** **backups**(): [`Backups`](Backups.md)

Defined in: [src/core/client.ts:258](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L258)

Lazy native backup schedules; no local scheduler or remote work starts on access.

##### Returns

[`Backups`](Backups.md)

***

### bulk

#### Get Signature

> **get** **bulk**(): [`Bulk`](../bulk/classes/Bulk.md)

Defined in: [src/core/client.ts:209](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L209)

Explicit bounded operations; each callback uses the existing client transport limits.

##### Returns

[`Bulk`](../bulk/classes/Bulk.md)

***

### cluster

#### Get Signature

> **get** **cluster**(): [`Cluster`](Cluster.md)

Defined in: [src/core/client.ts:323](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L323)

Creates a cluster resource lazily without network activity.

##### Returns

[`Cluster`](Cluster.md)

***

### events

#### Get Signature

> **get** **events**(): [`InfrastructureEvents`](../events/classes/InfrastructureEvents.md)

Defined in: [src/core/client.ts:168](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L168)

Explicit single-cluster polling source; construction performs no I/O.

##### Returns

[`InfrastructureEvents`](../events/classes/InfrastructureEvents.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/core/client.ts:273](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L273)

Lazy datacenter firewall; no activation or default policy change is implicit.

##### Returns

[`Firewall`](Firewall.md)

***

### ha

#### Get Signature

> **get** **ha**(): [`HA`](../ha/classes/HA.md)

Defined in: [src/core/client.ts:240](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L240)

Native HA policies and observations; never an SDK scheduler.

##### Returns

[`HA`](../ha/classes/HA.md)

***

### hardware

#### Get Signature

> **get** **hardware**(): [`Hardware`](../hardware/classes/Hardware.md)

Defined in: [src/core/client.ts:215](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L215)

Explicit cluster hardware mappings; no device scan occurs on access.

##### Returns

[`Hardware`](../hardware/classes/Hardware.md)

***

### images

#### Get Signature

> **get** **images**(): [`ImageCatalog`](ImageCatalog.md)

Defined in: [src/core/client.ts:142](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L142)

Unified native image discovery; construction performs no I/O.

##### Returns

[`ImageCatalog`](ImageCatalog.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): [`ClusterLXC`](ClusterLXC.md)

Defined in: [src/core/client.ts:250](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L250)

On-demand cluster container discovery without caching node placement.

##### Returns

[`ClusterLXC`](ClusterLXC.md)

***

### metricServers

#### Get Signature

> **get** **metricServers**(): [`MetricServers`](MetricServers.md)

Defined in: [src/core/client.ts:199](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L199)

Native external metric exporter configuration; no SDK-owned export loop.

##### Returns

[`MetricServers`](MetricServers.md)

***

### nodes

#### Get Signature

> **get** **nodes**(): [`Nodes`](Nodes.md)

Defined in: [src/core/client.ts:317](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L317)

Returns the lazy node collection; accessing it performs no I/O.

##### Returns

[`Nodes`](Nodes.md)

***

### notifications

#### Get Signature

> **get** **notifications**(): [`Notifications`](../notifications/classes/Notifications.md)

Defined in: [src/core/client.ts:194](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L194)

Native notification configuration; never sends messages during construction.

##### Returns

[`Notifications`](../notifications/classes/Notifications.md)

***

### placement

#### Get Signature

> **get** **placement**(): [`Placement`](../placement/classes/Placement.md)

Defined in: [src/core/client.ts:228](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L228)

Read-only capacity discovery and ranking; does not reserve resources.

##### Returns

[`Placement`](../placement/classes/Placement.md)

***

### pools

#### Get Signature

> **get** **pools**(): [`Pools`](../pools/classes/Pools.md)

Defined in: [src/core/client.ts:204](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L204)

Inert native resource pool collection.

##### Returns

[`Pools`](../pools/classes/Pools.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): [`ClusterQemu`](ClusterQemu.md)

Defined in: [src/core/client.ts:300](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L300)

Returns inert cluster-wide discovery; node placement is fetched only by list/find.

##### Returns

[`ClusterQemu`](ClusterQemu.md)

***

### replication

#### Get Signature

> **get** **replication**(): [`Replication`](../replication/classes/Replication.md)

Defined in: [src/core/client.ts:245](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L245)

Native replication configuration; never starts a local scheduler.

##### Returns

[`Replication`](../replication/classes/Replication.md)

***

### sdn

#### Get Signature

> **get** **sdn**(): [`SDN`](SDN.md)

Defined in: [src/core/client.ts:281](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L281)

Returns inert cluster SDN access; mutations never implicitly apply configuration.

##### Returns

[`SDN`](SDN.md)

***

### storage

#### Get Signature

> **get** **storage**(): [`StorageDefinitions`](StorageDefinitions.md)

Defined in: [src/core/client.ts:267](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L267)

Lazy cluster storage definitions; node-local capacity is exposed through node.storage.

##### Returns

[`StorageDefinitions`](StorageDefinitions.md)

***

### tasks

#### Get Signature

> **get** **tasks**(): [`Tasks`](Tasks.md)

Defined in: [src/core/client.ts:308](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L308)

Creates inert task access lazily; no task is polled until explicitly requested.

##### Returns

[`Tasks`](Tasks.md)

***

### templates

#### Get Signature

> **get** **templates**(): [`TemplateCatalog`](TemplateCatalog.md)

Defined in: [src/core/client.ts:146](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L146)

Unified native compute template discovery; archives remain image content.

##### Returns

[`TemplateCatalog`](TemplateCatalog.md)

***

### topology

#### Get Signature

> **get** **topology**(): `object`

Defined in: [src/core/client.ts:160](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L160)

Explicit single-cluster topology; detailed native reads require include selectors.

##### Returns

###### get

> **get**: (`options`) => `Promise`\<[`InfrastructureTopology`](../topology/classes/InfrastructureTopology.md)\>

Collects an ACL-filtered graph without background activity.

###### Parameters

###### options?

[`TopologyDiscoveryOptions`](../topology/interfaces/TopologyDiscoveryOptions.md) = `{}`

###### Returns

`Promise`\<[`InfrastructureTopology`](../topology/classes/InfrastructureTopology.md)\>

## Methods

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [src/core/client.ts:386](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L386)

Releases local waiters, drops credentials and destroys owned connections.
Never closes injected transports or cancels remote tasks. Idempotent.
JavaScript cannot guarantee secure memory erasure.

#### Returns

`Promise`\<`void`\>

When local shutdown has been requested; remote work may continue.

***

### toJSON()

> **toJSON**(): `object`

Defined in: [src/core/client.ts:151](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L151)

Safe automatic serialization without credentials, transport state or registered client objects.

#### Returns

`object`

##### closed

> **closed**: `boolean`

##### type

> **type**: `string` = `"ProxmoxClient"`

***

### version()

> **version**(`options?`): `Promise`\<[`ProxmoxVersion`](../interfaces/ProxmoxVersion.md)\>

Defined in: [src/core/client.ts:377](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L377)

Fetches native version details from GET /version; requires authentication.

#### Parameters

##### options?

[`RawOptions`](../type-aliases/RawOptions.md) = `{}`

Optional query settings and local cancellation signal.

#### Returns

`Promise`\<[`ProxmoxVersion`](../interfaces/ProxmoxVersion.md)\>

Validated version fields for the responding node; no live compatibility is inferred.

#### Throws

For auth, validation, network, timeout or cancellation failure.
