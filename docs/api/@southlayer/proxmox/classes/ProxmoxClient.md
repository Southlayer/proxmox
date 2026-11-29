# Class: ProxmoxClient

Defined in: [src/core/client.ts:123](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L123)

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

Defined in: [src/core/client.ts:218](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L218)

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

Defined in: [src/core/client.ts:174](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L174)

Authenticated low-level API; responses remain unknown.

## Accessors

### backups

#### Get Signature

> **get** **backups**(): [`Backups`](Backups.md)

Defined in: [src/core/client.ts:144](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L144)

Lazy native backup schedules; no local scheduler or remote work starts on access.

##### Returns

[`Backups`](Backups.md)

***

### cluster

#### Get Signature

> **get** **cluster**(): [`Cluster`](Cluster.md)

Defined in: [src/core/client.ts:209](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L209)

Creates a cluster resource lazily without network activity.

##### Returns

[`Cluster`](Cluster.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/core/client.ts:159](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L159)

Lazy datacenter firewall; no activation or default policy change is implicit.

##### Returns

[`Firewall`](Firewall.md)

***

### ha

#### Get Signature

> **get** **ha**(): [`HA`](../ha/classes/HA.md)

Defined in: [src/core/client.ts:126](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L126)

Native HA policies and observations; never an SDK scheduler.

##### Returns

[`HA`](../ha/classes/HA.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): [`ClusterLXC`](ClusterLXC.md)

Defined in: [src/core/client.ts:136](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L136)

On-demand cluster container discovery without caching node placement.

##### Returns

[`ClusterLXC`](ClusterLXC.md)

***

### nodes

#### Get Signature

> **get** **nodes**(): [`Nodes`](Nodes.md)

Defined in: [src/core/client.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L203)

Returns the lazy node collection; accessing it performs no I/O.

##### Returns

[`Nodes`](Nodes.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): [`ClusterQemu`](ClusterQemu.md)

Defined in: [src/core/client.ts:186](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L186)

Returns inert cluster-wide discovery; node placement is fetched only by list/find.

##### Returns

[`ClusterQemu`](ClusterQemu.md)

***

### replication

#### Get Signature

> **get** **replication**(): [`Replication`](../replication/classes/Replication.md)

Defined in: [src/core/client.ts:131](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L131)

Native replication configuration; never starts a local scheduler.

##### Returns

[`Replication`](../replication/classes/Replication.md)

***

### sdn

#### Get Signature

> **get** **sdn**(): [`SDN`](SDN.md)

Defined in: [src/core/client.ts:167](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L167)

Returns inert cluster SDN access; mutations never implicitly apply configuration.

##### Returns

[`SDN`](SDN.md)

***

### storage

#### Get Signature

> **get** **storage**(): [`StorageDefinitions`](StorageDefinitions.md)

Defined in: [src/core/client.ts:153](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L153)

Lazy cluster storage definitions; node-local capacity is exposed through node.storage.

##### Returns

[`StorageDefinitions`](StorageDefinitions.md)

***

### tasks

#### Get Signature

> **get** **tasks**(): [`Tasks`](Tasks.md)

Defined in: [src/core/client.ts:194](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L194)

Creates inert task access lazily; no task is polled until explicitly requested.

##### Returns

[`Tasks`](Tasks.md)

## Methods

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [src/core/client.ts:263](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L263)

Releases local waiters, drops credentials and destroys owned connections.
Never closes injected transports or cancels remote tasks. Idempotent.
JavaScript cannot guarantee secure memory erasure.

#### Returns

`Promise`\<`void`\>

When local shutdown has been requested; remote work may continue.

***

### version()

> **version**(`options?`): `Promise`\<[`ProxmoxVersion`](../interfaces/ProxmoxVersion.md)\>

Defined in: [src/core/client.ts:254](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L254)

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
