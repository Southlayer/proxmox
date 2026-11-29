# Class: ProxmoxClient

Defined in: [src/core/client.ts:129](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L129)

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

Defined in: [src/core/client.ts:244](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L244)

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

Defined in: [src/core/client.ts:200](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L200)

Authenticated low-level API; responses remain unknown.

## Accessors

### access

#### Get Signature

> **get** **access**(): [`Access`](../access/classes/Access.md)

Defined in: [src/core/client.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L147)

Explicit native account/permission administration.

##### Returns

[`Access`](../access/classes/Access.md)

***

### acmeAccounts

#### Get Signature

> **get** **acmeAccounts**(): [`ACMEAccounts`](../certificates/classes/ACMEAccounts.md)

Defined in: [src/core/client.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L132)

Explicit cluster ACME account administration.

##### Returns

[`ACMEAccounts`](../certificates/classes/ACMEAccounts.md)

***

### backups

#### Get Signature

> **get** **backups**(): [`Backups`](Backups.md)

Defined in: [src/core/client.ts:170](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L170)

Lazy native backup schedules; no local scheduler or remote work starts on access.

##### Returns

[`Backups`](Backups.md)

***

### cluster

#### Get Signature

> **get** **cluster**(): [`Cluster`](Cluster.md)

Defined in: [src/core/client.ts:235](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L235)

Creates a cluster resource lazily without network activity.

##### Returns

[`Cluster`](Cluster.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/core/client.ts:185](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L185)

Lazy datacenter firewall; no activation or default policy change is implicit.

##### Returns

[`Firewall`](Firewall.md)

***

### ha

#### Get Signature

> **get** **ha**(): [`HA`](../../../resources/ha/classes/HA.md)

Defined in: [src/core/client.ts:152](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L152)

Native HA policies and observations; never an SDK scheduler.

##### Returns

[`HA`](../../../resources/ha/classes/HA.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): [`ClusterLXC`](ClusterLXC.md)

Defined in: [src/core/client.ts:162](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L162)

On-demand cluster container discovery without caching node placement.

##### Returns

[`ClusterLXC`](ClusterLXC.md)

***

### nodes

#### Get Signature

> **get** **nodes**(): [`Nodes`](Nodes.md)

Defined in: [src/core/client.ts:229](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L229)

Returns the lazy node collection; accessing it performs no I/O.

##### Returns

[`Nodes`](Nodes.md)

***

### placement

#### Get Signature

> **get** **placement**(): [`Placement`](../placement/classes/Placement.md)

Defined in: [src/core/client.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L140)

Read-only capacity discovery and ranking; does not reserve resources.

##### Returns

[`Placement`](../placement/classes/Placement.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): [`ClusterQemu`](ClusterQemu.md)

Defined in: [src/core/client.ts:212](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L212)

Returns inert cluster-wide discovery; node placement is fetched only by list/find.

##### Returns

[`ClusterQemu`](ClusterQemu.md)

***

### replication

#### Get Signature

> **get** **replication**(): [`Replication`](../replication/classes/Replication.md)

Defined in: [src/core/client.ts:157](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L157)

Native replication configuration; never starts a local scheduler.

##### Returns

[`Replication`](../replication/classes/Replication.md)

***

### sdn

#### Get Signature

> **get** **sdn**(): [`SDN`](SDN.md)

Defined in: [src/core/client.ts:193](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L193)

Returns inert cluster SDN access; mutations never implicitly apply configuration.

##### Returns

[`SDN`](SDN.md)

***

### storage

#### Get Signature

> **get** **storage**(): [`StorageDefinitions`](StorageDefinitions.md)

Defined in: [src/core/client.ts:179](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L179)

Lazy cluster storage definitions; node-local capacity is exposed through node.storage.

##### Returns

[`StorageDefinitions`](StorageDefinitions.md)

***

### tasks

#### Get Signature

> **get** **tasks**(): [`Tasks`](Tasks.md)

Defined in: [src/core/client.ts:220](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L220)

Creates inert task access lazily; no task is polled until explicitly requested.

##### Returns

[`Tasks`](Tasks.md)

## Methods

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [src/core/client.ts:289](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L289)

Releases local waiters, drops credentials and destroys owned connections.
Never closes injected transports or cancels remote tasks. Idempotent.
JavaScript cannot guarantee secure memory erasure.

#### Returns

`Promise`\<`void`\>

When local shutdown has been requested; remote work may continue.

***

### version()

> **version**(`options?`): `Promise`\<[`ProxmoxVersion`](../interfaces/ProxmoxVersion.md)\>

Defined in: [src/core/client.ts:280](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L280)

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
