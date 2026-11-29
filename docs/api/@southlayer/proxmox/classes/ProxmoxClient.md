# Class: ProxmoxClient

Defined in: [src/core/client.ts:133](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L133)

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

Defined in: [src/core/client.ts:268](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L268)

Composes one validated credential snapshot and transport.

#### Parameters

##### options

[`ClientOptions`](../interfaces/ClientOptions.md)

Trusted deployment settings; injected transports remain caller-owned.

#### Returns

`ProxmoxClient`

#### Throws

For malformed JavaScript options or credentials.

## Properties

### raw

> `readonly` **raw**: [`RawApi`](RawApi.md)

Defined in: [src/core/client.ts:224](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L224)

Authenticated low-level API; responses remain unknown.

## Accessors

### access

#### Get Signature

> **get** **access**(): [`Access`](../access/classes/Access.md)

Defined in: [src/core/client.ts:171](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L171)

Explicit native account/permission administration.

##### Returns

[`Access`](../access/classes/Access.md)

***

### acmeAccounts

#### Get Signature

> **get** **acmeAccounts**(): [`ACMEAccounts`](../certificates/classes/ACMEAccounts.md)

Defined in: [src/core/client.ts:156](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L156)

Explicit cluster ACME account administration.

##### Returns

[`ACMEAccounts`](../certificates/classes/ACMEAccounts.md)

***

### backups

#### Get Signature

> **get** **backups**(): [`Backups`](Backups.md)

Defined in: [src/core/client.ts:194](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L194)

Lazy native backup schedules; no local scheduler or remote work starts on access.

##### Returns

[`Backups`](Backups.md)

***

### bulk

#### Get Signature

> **get** **bulk**(): [`Bulk`](../bulk/classes/Bulk.md)

Defined in: [src/core/client.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L145)

Explicit bounded operations; each callback uses the existing client transport limits.

##### Returns

[`Bulk`](../bulk/classes/Bulk.md)

***

### cluster

#### Get Signature

> **get** **cluster**(): [`Cluster`](Cluster.md)

Defined in: [src/core/client.ts:259](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L259)

Creates a cluster resource lazily without network activity.

##### Returns

[`Cluster`](Cluster.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/core/client.ts:209](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L209)

Lazy datacenter firewall; no activation or default policy change is implicit.

##### Returns

[`Firewall`](Firewall.md)

***

### ha

#### Get Signature

> **get** **ha**(): [`HA`](../ha/classes/HA.md)

Defined in: [src/core/client.ts:176](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L176)

Native HA policies and observations; never an SDK scheduler.

##### Returns

[`HA`](../ha/classes/HA.md)

***

### hardware

#### Get Signature

> **get** **hardware**(): [`Hardware`](../hardware/classes/Hardware.md)

Defined in: [src/core/client.ts:151](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L151)

Explicit cluster hardware mappings; no device scan occurs on access.

##### Returns

[`Hardware`](../hardware/classes/Hardware.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): [`ClusterLXC`](ClusterLXC.md)

Defined in: [src/core/client.ts:186](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L186)

On-demand cluster container discovery without caching node placement.

##### Returns

[`ClusterLXC`](ClusterLXC.md)

***

### metricServers

#### Get Signature

> **get** **metricServers**(): [`MetricServers`](MetricServers.md)

Defined in: [src/core/client.ts:135](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L135)

Native external metric exporter configuration; no SDK-owned export loop.

##### Returns

[`MetricServers`](MetricServers.md)

***

### nodes

#### Get Signature

> **get** **nodes**(): [`Nodes`](Nodes.md)

Defined in: [src/core/client.ts:253](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L253)

Returns the lazy node collection; accessing it performs no I/O.

##### Returns

[`Nodes`](Nodes.md)

***

### placement

#### Get Signature

> **get** **placement**(): [`Placement`](../placement/classes/Placement.md)

Defined in: [src/core/client.ts:164](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L164)

Read-only capacity discovery and ranking; does not reserve resources.

##### Returns

[`Placement`](../placement/classes/Placement.md)

***

### pools

#### Get Signature

> **get** **pools**(): [`Pools`](../pools/classes/Pools.md)

Defined in: [src/core/client.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L140)

Inert native resource pool collection.

##### Returns

[`Pools`](../pools/classes/Pools.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): [`ClusterQemu`](ClusterQemu.md)

Defined in: [src/core/client.ts:236](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L236)

Returns inert cluster-wide discovery; node placement is fetched only by list/find.

##### Returns

[`ClusterQemu`](ClusterQemu.md)

***

### replication

#### Get Signature

> **get** **replication**(): [`Replication`](../replication/classes/Replication.md)

Defined in: [src/core/client.ts:181](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L181)

Native replication configuration; never starts a local scheduler.

##### Returns

[`Replication`](../replication/classes/Replication.md)

***

### sdn

#### Get Signature

> **get** **sdn**(): [`SDN`](SDN.md)

Defined in: [src/core/client.ts:217](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L217)

Returns inert cluster SDN access; mutations never implicitly apply configuration.

##### Returns

[`SDN`](SDN.md)

***

### storage

#### Get Signature

> **get** **storage**(): [`StorageDefinitions`](StorageDefinitions.md)

Defined in: [src/core/client.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L203)

Lazy cluster storage definitions; node-local capacity is exposed through node.storage.

##### Returns

[`StorageDefinitions`](StorageDefinitions.md)

***

### tasks

#### Get Signature

> **get** **tasks**(): [`Tasks`](Tasks.md)

Defined in: [src/core/client.ts:244](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L244)

Creates inert task access lazily; no task is polled until explicitly requested.

##### Returns

[`Tasks`](Tasks.md)

## Methods

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [src/core/client.ts:313](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L313)

Releases local waiters, drops credentials and destroys owned connections.
Never closes injected transports or cancels remote tasks. Idempotent.
JavaScript cannot guarantee secure memory erasure.

#### Returns

`Promise`\<`void`\>

When local shutdown has been requested; remote work may continue.

***

### version()

> **version**(`options?`): `Promise`\<[`ProxmoxVersion`](../interfaces/ProxmoxVersion.md)\>

Defined in: [src/core/client.ts:304](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L304)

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
