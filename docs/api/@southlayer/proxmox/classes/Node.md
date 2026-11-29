# Class: Node

Defined in: [src/resources/nodes/nodes.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L93)

Lightweight node scope with explicitly requested host and VM operations.

## Constructors

### Constructor

> **new Node**(`raw`, `name`, `getTasks`): `Node`

Defined in: [src/resources/nodes/nodes.ts:175](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L175)

Creates a local handle without network activity.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

Shared authenticated native access.

##### name

`string`

Valid cluster node name.

##### getTasks

() => [`Tasks`](Tasks.md)

Lazy client-local task resolver.

#### Returns

`Node`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/nodes/nodes.ts:178](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L178)

Stable node name; handle creation does not prove remote existence.

## Accessors

### backups

#### Get Signature

> **get** **backups**(): [`NodeBackups`](NodeBackups.md)

Defined in: [src/resources/nodes/nodes.ts:123](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L123)

Lazy explicit backup submission for this node, separate from cluster schedules.

##### Returns

[`NodeBackups`](NodeBackups.md)

***

### ceph

#### Get Signature

> **get** **ceph**(): [`Ceph`](Ceph.md)

Defined in: [src/resources/nodes/nodes.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L113)

Lazy Ceph administration through this requesting node; distributed status is cluster-wide.

##### Returns

[`Ceph`](Ceph.md)

***

### certificates

#### Get Signature

> **get** **certificates**(): [`Certificates`](../certificates/classes/Certificates.md)

Defined in: [src/resources/nodes/nodes.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L95)

Explicit certificate management; access performs no I/O or renewal.

##### Returns

[`Certificates`](../certificates/classes/Certificates.md)

***

### console

#### Get Signature

> **get** **console**(): [`Consoles`](../console/classes/Consoles.md)

Defined in: [src/resources/nodes/nodes.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L103)

Native console creation; caller owns authenticated connection and cleanup.

##### Returns

[`Consoles`](../console/classes/Consoles.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/nodes/nodes.ts:142](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L142)

Lazy node firewall; no automatic activation or host network reload.

##### Returns

[`Firewall`](Firewall.md)

***

### lxc

#### Get Signature

> **get** **lxc**(): [`LXC`](LXC.md)

Defined in: [src/resources/nodes/nodes.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L108)

Lazy native container collection; construction performs no I/O.

##### Returns

[`LXC`](LXC.md)

***

### metrics

#### Get Signature

> **get** **metrics**(): [`Metrics`](Metrics.md)

Defined in: [src/resources/nodes/nodes.ts:99](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L99)

Explicit native historical data access; no collection starts on access.

##### Returns

[`Metrics`](Metrics.md)

***

### network

#### Get Signature

> **get** **network**(): [`HostNetwork`](HostNetwork.md)

Defined in: [src/resources/nodes/nodes.ts:151](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L151)

Lazy host network configuration. Applying changes is explicit and can disconnect this node.

##### Returns

[`HostNetwork`](HostNetwork.md)

***

### qemu

#### Get Signature

> **get** **qemu**(): [`Qemu`](Qemu.md)

Defined in: [src/resources/nodes/nodes.ts:159](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L159)

Returns inert QEMU access sharing the client task registry and transport.

##### Returns

[`Qemu`](Qemu.md)

***

### storage

#### Get Signature

> **get** **storage**(): [`NodeStorages`](NodeStorages.md)

Defined in: [src/resources/nodes/nodes.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L132)

Lazy node-local storage availability/content; cluster definitions live at client.storage.

##### Returns

[`NodeStorages`](NodeStorages.md)

***

### tasks

#### Get Signature

> **get** **tasks**(): [`NodeTasks`](NodeTasks.md)

Defined in: [src/resources/nodes/nodes.ts:165](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L165)

Returns node-scoped task history lazily using shared client task access.

##### Returns

[`NodeTasks`](NodeTasks.md)

## Methods

### hardware()

> **hardware**(`options?`): `Promise`\<[`CpuInfo`](../interfaces/CpuInfo.md)\>

Defined in: [src/resources/nodes/nodes.ts:208](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L208)

Reads CPU hardware metadata from the verified status endpoint.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`CpuInfo`](../interfaces/CpuInfo.md)\>

CPU model/socket/core/thread information; does not enumerate PCI or disks.

***

### info()

> **info**(`options?`): `Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md) \| `undefined`\>

Defined in: [src/resources/nodes/nodes.ts:188](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L188)

Retrieves this node's discovery entry without probing the host.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`NodeInfo`](../interfaces/NodeInfo.md) \| `undefined`\>

Entry if listed; absence is not an authorization-independent existence check.

***

### status()

> **status**(`options?`): `Promise`\<[`NodeStatus`](../interfaces/NodeStatus.md)\>

Defined in: [src/resources/nodes/nodes.ts:198](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/nodes.ts#L198)

Reads host status, utilization and CPU metadata; requires Sys.Audit on this node.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`NodeStatus`](../interfaces/NodeStatus.md)\>

Validated status with bytes/seconds/CPU ratio kept in native units.
